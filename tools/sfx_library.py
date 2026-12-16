"""SFX library: a small local cache of free CC0 sound effects that grows on demand, its index, and the online fetch.

Nothing big is downloaded. tools/sfx_pick.py asks for the sounds an episode needs; whatever the cache lacks is searched
online and only the best match is downloaded (usually well under 1 MB). The cache is capped (default 300 MB, env
SFX_CACHE_MB); the files fetched least recently are deleted first when it is over the cap.

    python tools/sfx_library.py kenney        # one-off: Kenney's CC0 audio packs (UI, impacts, foley, game sounds; a few MB)
    python tools/sfx_library.py index         # measure new or changed files (sfx_pick.py does this by itself)
    python tools/sfx_library.py status        # size, files, sounds, today's online searches
    python tools/sfx_library.py prune         # bring the cache under its cap
    --lib <folder>   another cache folder (default: $SFX_LIBRARY or /mnt/project-files/sfx_library)

Sources, all public domain (CC0 or no copyright: any use, monetized YouTube included, no credit needed):
- openverse/: single sounds found through the Openverse API (api.openverse.org, no account or key), CC0 only, from
  Freesound; the file comes from cdn.freesound.org (Freesound's high-quality mp3 preview). Every file has a
  <id>.json beside it with title, tags, creator, licence and the sound's page, for the cue sheet.
  Openverse allows anonymous searches per network address (100 a minute, 1000 a day in Dec 2026; on a shared cloud
  network others use the same allowance). Searches are cached in openverse/_search/; quota.json pauses searching
  for an hour after a refusal. The cache keeps working offline.
- commons/: Wikimedia Commons audio files (commons.wikimedia.org search, file from upload.wikimedia.org), kept only
  when the file page's licence reads CC0 or Public domain; used when Openverse has nothing good or is refusing.
  Commons also limits requests per network address; after a refusal it is not asked for 15 minutes.
- kenney/: Kenney's audio packs (kenney.nl), unzipped; License.txt of each pack kept beside it.
Hosts needed: api.openverse.org, cdn.freesound.org, commons.wikimedia.org, upload.wikimedia.org, kenney.nl.

Index (<cache>/index.json): per file its path, source, licence, duration, tags (file name, folder, Freesound tags,
UCS category ids such as METLImpt = metal impact spelled out); per region (one separate sound inside the file, found
by silence gaps): start, duration, kind (hit = one-shot up to 4 s, bed = steady loop or ambience, long = the rest),
peak dBFS, loudness (max momentary and integrated LUFS), attack offset, brightness. Needs numpy and ffmpeg only."""
import os, sys, json, re, subprocess, argparse, time, hashlib, zipfile, shutil, urllib.request, urllib.parse, urllib.error
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import audio_level as A

SR = 48000                                     # analysis rate = the skill's mix rate
AUDIO_EXT = ('.wav', '.flac', '.aif', '.aiff', '.mp3', '.ogg', '.m4a')
DEFAULT_LIB = os.environ.get('SFX_LIBRARY') or '/mnt/project-files/sfx_library'
CAP_MB = float(os.environ.get('SFX_CACHE_MB') or 300)
INDEX_NAME = 'index.json'
INDEX_VERSION = 2
UA = 'RicksClipsSFX/1.0 (personal sound-effect picker; a few requests per episode) python-urllib'
OPENVERSE = 'https://api.openverse.org/v1/audio/'
COMMONS = 'https://commons.wikimedia.org/w/api.php'
PAUSE = {'openverse': 3600, 'commons': 900}  # seconds without asking a source after it refused
OK_LICENCES = ('cc0', 'pdm')                   # public domain only: no credit line, no conditions
KENNEY_PACKS = ['interface-sounds', 'ui-audio', 'impact-sounds', 'rpg-audio', 'digital-audio', 'sci-fi-sounds', 'casino-audio']
SOURCES = {
    'openverse': {'source': 'Freesound via Openverse', 'licence': 'CC0 1.0 (public domain dedication)',
                  'licence_url': 'https://creativecommons.org/publicdomain/zero/1.0/', 'attribution': 'none required'},
    'commons': {'source': 'Wikimedia Commons', 'licence': 'CC0 1.0 or public domain (checked per file)',
                'licence_url': 'https://commons.wikimedia.org/wiki/Commons:Licensing', 'attribution': 'none required'},
    'kenney': {'source': 'Kenney (kenney.nl) audio packs', 'licence': 'CC0 1.0 (public domain dedication)',
               'licence_url': 'https://creativecommons.org/publicdomain/zero/1.0/', 'attribution': 'none required'}}

# ---------------------------------------------------------------- words: UCS category ids and synonyms
# UCS (Universal Category System) CatID = CATEGORY short + SubCategory short, e.g. METLImpt, VOXMale, AMBSubn, TOONMisc.
UCS_CAT = {
    'AERO': 'aircraft airplane plane jet', 'AIR': 'air hiss', 'ALRM': 'alarm siren', 'AMB': 'ambience ambient background',
    'ANML': 'animal', 'ARCH': 'archive', 'BEEP': 'beep', 'BELL': 'bell', 'BIRD': 'bird', 'BLLT': 'bullet', 'BOAT': 'boat ship',
    'BREA': 'breath', 'BRKN': 'broken', 'CERM': 'ceramic', 'CHAIN': 'chain', 'CHEM': 'chemical', 'CLOCK': 'clock',
    'CLOTH': 'cloth fabric clothes', 'COMM': 'communication phone radio', 'COM': 'communication phone radio',
    'COMP': 'computer', 'CREA': 'creature monster', 'CROWD': 'crowd people', 'CRWD': 'crowd people', 'DSGN': 'designed cinematic',
    'DEST': 'destruction debris', 'DIRT': 'dirt sand gravel', 'DOOR': 'door', 'DRWR': 'drawer', 'ELEC': 'electric electricity',
    'EQUI': 'equipment', 'EQUIP': 'equipment', 'EXPL': 'explosion', 'FART': 'fart', 'FEET': 'footstep step walk',
    'FGHT': 'fight', 'FIRE': 'fire', 'FIRW': 'firework', 'FOLY': 'foley', 'FOOD': 'food drink', 'FURN': 'furniture',
    'GAME': 'game', 'GEAR': 'gear', 'GLAS': 'glass', 'GORE': 'gore', 'GUN': 'gun', 'GUNS': 'gun', 'HORN': 'horn',
    'HMN': 'human', 'HUMN': 'human', 'ICE': 'ice', 'LASR': 'laser', 'LETH': 'leather', 'LIQ': 'liquid', 'MACH': 'machine',
    'MAG': 'magic spell', 'MAGC': 'magic spell', 'MECH': 'mechanical', 'METL': 'metal', 'MOTR': 'motor engine',
    'MOVE': 'movement', 'MUSC': 'music musical', 'NATR': 'nature disaster', 'OBJ': 'object', 'PAPR': 'paper',
    'PLAS': 'plastic', 'RAIN': 'rain', 'ROBO': 'robot', 'ROCK': 'rock stone', 'ROPE': 'rope', 'RUBB': 'rubber',
    'SCI': 'scifi', 'SNOW': 'snow', 'SPRT': 'sport', 'SWSH': 'swoosh whoosh swish', 'TOOL': 'tool', 'TOON': 'cartoon comedy',
    'TOY': 'toy', 'TRAN': 'train', 'TRNS': 'train', 'UI': 'ui interface', 'VEH': 'vehicle car', 'VOX': 'voice',
    'WATR': 'water', 'WEAP': 'weapon', 'WHSH': 'whoosh swoosh swish', 'WIND': 'wind', 'WNDW': 'window', 'WOOD': 'wood',
    'WHL': 'wheel', 'ENGN': 'engine', 'CART': 'cartoon', 'KIDS': 'child kid'}
UCS_SUB = {
    'impt': 'impact hit', 'mvmt': 'movement', 'misc': '', 'crkl': 'crackle', 'tick': 'tick', 'lug': 'luggage suitcase',
    'int': 'interior inside', 'ext': 'exterior outside', 'dsgn': 'designed', 'swrd': 'sword', 'rept': 'reptile',
    'sprt': 'sport', 'telph': 'telephone', 'type': 'typewriter', 'cas': 'casino', 'subn': 'suburban', 'urbn': 'urban city',
    'rurl': 'rural countryside', 'frst': 'forest', 'male': 'male man', 'fem': 'female woman', 'kid': 'child kid',
    'crsh': 'crash', 'brk': 'break', 'brkn': 'broken', 'slam': 'slam', 'open': 'open', 'clse': 'close', 'squk': 'squeak',
    'rstl': 'rustle', 'drip': 'drip', 'splsh': 'splash', 'flow': 'flow', 'wave': 'wave', 'scrp': 'scrape',
    'rub': 'rub', 'roll': 'roll', 'snap': 'snap', 'tonl': 'tonal', 'bass': 'bass', 'boom': 'boom', 'rise': 'riser rise',
    'down': 'downer', 'hit': 'hit', 'wtr': 'water', 'dog': 'dog', 'cat': 'cat', 'hors': 'horse', 'farm': 'farm',
    'bird': 'bird', 'insc': 'insect', 'crow': 'crow', 'jet': 'jet', 'prop': 'propeller', 'heli': 'helicopter',
    'car': 'car', 'truk': 'truck', 'bike': 'bike', 'moto': 'motorcycle', 'btn': 'button', 'clck': 'click',
    'glch': 'glitch', 'alrt': 'alert', 'spel': 'spell', 'shim': 'shimmer', 'pwr': 'power', 'cast': 'cast',
    'expl': 'explosion', 'debr': 'debris', 'punch': 'punch', 'kick': 'kick', 'body': 'body', 'grab': 'grab',
    'hndl': 'handle', 'knck': 'knock', 'lock': 'lock', 'crwd': 'crowd', 'wlla': 'walla crowd', 'laff': 'laugh',
    'lgh': 'laugh', 'scrm': 'scream', 'effr': 'effort', 'grunt': 'grunt', 'brth': 'breath', 'char': 'character',
    'whsh': 'whoosh', 'swsh': 'swoosh', 'pop': 'pop', 'boing': 'boing', 'zip': 'zip', 'blow': 'blow', 'gust': 'gust',
    'strm': 'storm', 'thun': 'thunder', 'hvy': 'heavy', 'lt': 'light', 'drop': 'drop', 'fall': 'fall', 'step': 'step',
    'run': 'run', 'walk': 'walk', 'jmp': 'jump', 'land': 'land'}

# words that mean the same thing for a search; one group per line. A query word pulls in its group at reduced weight.
SYNONYMS = [
    'hit impact bang thud thump knock smack whack strike bonk clonk',
    'punch hit fist sock', 'slap smack spank clap', 'kick boot',
    'whoosh swoosh swish swoop woosh pass by flyby swipe', 'fall drop tumble plop thud',
    'crash smash shatter break wreck', 'glass shatter break', 'explosion explode blast boom kaboom detonation',
    'footstep step walk footsteps feet stomp', 'run running sprint dash scurry', 'jump hop leap bounce boing spring',
    'boing spring bounce cartoon toon', 'cartoon toon comedy funny comic goofy silly',
    'pop bubble pluck blip', 'click tick tap button', 'ui interface menu notification blip beep',
    'ding chime bell ting ping', 'ting ping glint tink chime', 'magic spell sparkle shimmer twinkle fairy enchant',
    'laugh laughter chuckle giggle laughing', 'scream shout yell shriek', 'cheer applause clapping crowd hurray',
    'crowd people walla audience murmur', 'gasp breath surprise', 'cry sob', 'grunt effort strain',
    'door slam shut', 'open opening', 'close closing shut', 'creak squeak squeal', 'wood wooden timber plank',
    'metal metallic iron steel clang clank', 'clang clank ring metal', 'chain chains rattle',
    'paper page sheet rustle crumple', 'cloth fabric clothes rustle', 'rope string twang',
    'water splash liquid drip drop', 'splash splosh plunge', 'drip dripping drop', 'pour pouring fill',
    'rain drizzle shower downpour', 'thunder storm lightning rumble', 'wind gust breeze blow storm',
    'fire flame burn crackle bonfire', 'ice frozen crack freeze', 'electric electricity zap spark arc buzz',
    'zap laser shot', 'gun shot gunshot pistol rifle', 'sword blade slash cut swing', 'arrow bow',
    'car vehicle auto engine drive', 'engine motor rev', 'truck lorry', 'train railway locomotive',
    'plane airplane aircraft jet propeller', 'helicopter chopper', 'boat ship sea',
    'horn honk', 'siren alarm', 'phone telephone ring', 'typewriter type typing keyboard', 'clock tick tock',
    'dog bark woof', 'cat meow purr', 'bird birds chirp tweet song', 'chicken hen cluck', 'horse neigh hoof gallop',
    'cow moo', 'animal creature beast', 'insect bug fly buzz', 'monster creature growl roar', 'dinosaur trex roar',
    'ambience ambient background atmosphere room tone bed', 'forest woods jungle', 'city urban street traffic town',
    'night crickets insects evening', 'office indoor interior room', 'ocean sea waves beach shore', 'river stream creek',
    'riser rise build tension swell', 'drone tension dark eerie', 'spooky ghost haunted eerie creepy',
    'cinematic trailer designed epic', 'bass boom sub low drop downer', 'sad fail lose wah trombone',
    'win success reward achievement level up', 'coin money cash register', 'eat chew bite munch crunch',
    'drink sip gulp slurp', 'snore sleep', 'fart toot', 'kiss smooch', 'zip zipper', 'lock unlock key',
    'tire tyre wheel', 'rubber band stretch twang', 'chalk squeak scrape', 'slide skid scrape scratch',
    'robot mechanical servo', 'computer glitch digital data', 'scifi sci futuristic space']
STOP = set('a an the of on in at to and or with by for from into onto over under is are be this that it its'.split())
def stem(w):
    w = w.lower()
    for suf, rep in (('ies', 'y'), ('sses', 'ss'), ('ing', ''), ('ed', ''), ('es', ''), ('s', '')):
        if w.endswith(suf) and len(w) - len(suf) >= 3:
            return w[:-len(suf)] + rep
    return w


def words(text):
    """plain lower-case words of a name: splits CamelCase, underscores, punctuation; drops numbers and stop words"""
    text = re.sub(r'([a-z])([A-Z])', r'\1 \2', text)
    text = re.sub(r'([A-Z]+)([A-Z][a-z])', r'\1 \2', text)
    return [w for w in re.split(r'[^A-Za-z]+', text.lower()) if len(w) > 1 and w not in STOP]


SYN = {}
for line in SYNONYMS:
    g = [stem(w) for w in line.split()]
    for w in g:
        SYN.setdefault(w, set()).update(x for x in g if x != w)


def ucs_words(name):
    """'METLImpt_Big Gong_Creator_Lib' -> 'metal impact hit'; '' when the name has no UCS category id"""
    first = re.split(r'[_ ]', name, maxsplit=1)[0]
    m = re.match(r'^([A-Z]{2,})([a-z][A-Za-z]*)?$', first)
    if not m:
        return ''
    run, rest = m.group(1), m.group(2) or ''
    for cat, sub in ((run, rest), (run[:-1], run[-1] + rest)):
        if cat in UCS_CAT:
            s = sub.lower()
            return (UCS_CAT[cat] + ' ' + UCS_SUB.get(s, s)).strip()
    return ''




def doc_text(rel, side):
    """every word the search may match for one file: folders, file name, UCS meaning, Freesound title and tags"""
    parts = rel.replace('\\', '/').split('/')
    base = os.path.splitext(parts[-1])[0]
    t = [ucs_words(base), ' '.join(parts[1:-1])]
    if side:
        t += [side.get('title') or '', ' '.join(side.get('tags') or [])]
    else:
        t.append(base)
    return ' '.join(x for x in t if x)


# ---------------------------------------------------------------- audio
def probe(path):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=sample_rate,channels',
                        '-of', 'json', path], capture_output=True, text=True)
    j = json.loads(r.stdout or '{}')
    st = (j.get('streams') or [{}])[0]
    return float((j.get('format') or {}).get('duration') or 0), int(st.get('sample_rate') or 0), int(st.get('channels') or 0)


def decode(path, start=None, dur=None, ch=1, sr=SR):
    cmd = ['ffmpeg', '-v', 'error', '-nostdin']
    if start:
        cmd += ['-ss', '%.4f' % start]
    if dur:
        cmd += ['-t', '%.4f' % dur]
    cmd += ['-i', path, '-ac', str(ch), '-ar', str(sr), '-f', 'f32le', '-']
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).astype(np.float64)
    return x.reshape(-1, ch) if ch > 1 else x


def env_db(x, hop=480):
    n = len(x) // hop
    if n == 0:
        return np.array([-120.0])
    return 20 * np.log10(np.sqrt((x[:n * hop].reshape(n, hop) ** 2).mean(1)) + 1e-9)


def regions(x, sr=SR):
    """separate sounds inside one file: 10 ms blocks above (peak - 35 dB), gaps under 0.2 s merged, each extended
    over its tail down to (peak - 50 dB). A file that never falls silent for 0.2 s is one region."""
    hop = sr // 100
    e = env_db(x, hop)
    on = e > max(e.max() - 35, -65)
    segs, i, n = [], 0, len(on)
    while i < n:
        if on[i]:
            j = i
            while j < n and on[j]:
                j += 1
            if segs and i - segs[-1][1] < 20:
                segs[-1][1] = j
            else:
                segs.append([i, j])
            i = j
        else:
            i += 1
    segs = [s for s in segs if s[1] - s[0] >= 4]
    if not segs or len(segs) > 120:            # silence, or a texture rather than separate takes
        return [(0, len(x))]
    out, tail = [], e.max() - 50
    for k, (a, b) in enumerate(segs):
        stop = segs[k + 1][0] if k + 1 < len(segs) else n
        while b < stop and e[b] > tail:
            b += 1
        out.append((max(0, a - 1) * hop, min(len(x), b * hop)))
    return out


def describe_region(x, sr=SR):
    dur = len(x) / sr
    li, lm = A.loudness(x, sr)
    e = env_db(x, sr // 200)                   # 5 ms blocks
    attack = float(np.argmax(e > e.max() - 30)) * (sr // 200) / sr
    seg = x[:min(len(x), sr * 4)]
    if len(seg) > 16:
        sp = np.abs(np.fft.rfft(seg * np.hanning(len(seg))))
        centroid = float((sp * np.fft.rfftfreq(len(seg), 1 / sr)).sum() / (sp.sum() + 1e-9))
    else:
        centroid = 0.0
    e4 = env_db(x, sr // 10)
    steady = float(np.std(e4[e4 > e4.max() - 30])) if len(e4) > 5 else 99.0
    kind = 'hit' if dur <= 4.0 else ('bed' if dur >= 8.0 and steady < 4.5 else 'long')
    return {'dur': round(dur, 3), 'kind': kind, 'peak_db': round(float(20 * np.log10(abs(x).max() + 1e-9)), 1),
            'lufs_i': round(li, 1), 'lufs_m_max': round(lm, 1), 'attack': round(attack, 3),
            'centroid_hz': round(centroid), 'steady_db': round(steady, 1)}


def analyse(path):
    dur, sr, ch = probe(path)
    x = decode(path)
    regs = [dict(describe_region(x[a:b]), start=round(a / SR, 3)) for a, b in regions(x)]
    if len(regs) > 1 and not any(r['kind'] == 'hit' for r in regs):
        regs = [dict(describe_region(x), start=0.0)]   # long pieces of one texture: keep the file whole
    return {'dur': round(dur, 3), 'sr': sr, 'ch': ch, 'regions': regs}


# ---------------------------------------------------------------- the cache and its index
def sidecar(full):
    p = os.path.splitext(full)[0] + '.json'
    return json.load(open(p, encoding='utf-8')) if os.path.isfile(p) else None


def _audio_files(lib):
    for d in SOURCES:
        for root, dirs, names in os.walk(os.path.join(lib, d)):
            dirs[:] = sorted(x for x in dirs if not x.startswith('_'))
            for nm in sorted(names):
                if nm.lower().endswith(AUDIO_EXT) and not nm.startswith('.') and not nm.lower().startswith('preview'):  # a pack's demo montage is not one sound
                    yield d, os.path.join(root, nm)


def build(lib, rebuild=False, log=print):
    """measure new or changed files; drop files that are gone. Returns the index."""
    p = os.path.join(lib, INDEX_NAME)
    old = {}
    if os.path.isfile(p) and not rebuild:
        j = json.load(open(p, encoding='utf-8'))
        if j.get('version') == INDEX_VERSION:
            old = {f['path']: f for f in j['files']}
    files, n_new = [], 0
    for d, full in _audio_files(lib):
        rel = os.path.relpath(full, lib).replace('\\', '/')
        st = os.stat(full)
        o = old.get(rel)
        if o and o.get('size') == st.st_size:
            files.append(o); continue
        try:
            a = analyse(full)
        except Exception as ex:
            log('skip %s: %s' % (rel, str(ex)[:120])); continue
        side = sidecar(full)
        a.update(path=rel, source=d, size=st.st_size, text=doc_text(rel, side),
                 licence=(side or {}).get('license') or SOURCES[d]['licence'],
                 title=(side or {}).get('title') or os.path.splitext(os.path.basename(rel))[0],
                 creator=(side or {}).get('creator') or ('Kenney' if d == 'kenney' else ''),
                 page=(side or {}).get('page') or '')
        files.append(a); n_new += 1
        if n_new % 50 == 0:
            log('%d measured' % n_new)
    idx = {'version': INDEX_VERSION, 'built': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()), 'sources': SOURCES, 'files': files}
    os.makedirs(lib, exist_ok=True)
    json.dump(idx, open(p + '.tmp', 'w', encoding='utf-8'), separators=(',', ':'))
    os.replace(p + '.tmp', p)
    if n_new:
        log('index: %d files, %d sounds, %d newly measured' % (len(files), sum(len(f['regions']) for f in files), n_new))
    return idx


def load_index(lib):
    return build(lib, log=lambda s: print(s, file=sys.stderr))


def cache_mb(lib):
    tot = 0
    for root, dirs, names in os.walk(lib):
        tot += sum(os.path.getsize(os.path.join(root, n)) for n in names)
    return tot / 1e6


def touch(lib, rel):
    """mark a fetched file as just used, so pruning keeps it"""
    p = os.path.splitext(os.path.join(lib, rel))[0] + '.json'
    if os.path.isfile(p):
        j = json.load(open(p, encoding='utf-8')); j['last_used'] = time.time()
        json.dump(j, open(p, 'w', encoding='utf-8'), indent=1)


def prune(lib, cap_mb=CAP_MB, log=print):
    """delete the fetched files (openverse, commons) used least recently until the cache is under its cap (Kenney stays)"""
    size = cache_mb(lib)
    if size <= cap_mb:
        return 0
    items = []
    for d, full in _audio_files(lib):
        if d in ('openverse', 'commons'):
            s = sidecar(full) or {}
            items.append((s.get('last_used') or s.get('fetched') or 0, full))
    n = 0
    for _, full in sorted(items):
        if size <= cap_mb * 0.9:
            break
        side = os.path.splitext(full)[0] + '.json'
        size -= (os.path.getsize(full) + (os.path.getsize(side) if os.path.isfile(side) else 0)) / 1e6
        os.remove(full)
        if os.path.isfile(side):
            os.remove(side)
        n += 1
    log('pruned %d fetched sounds; cache now %.0f MB (cap %.0f)' % (n, cache_mb(lib), cap_mb))
    build(lib, log=log)
    return n


# ---------------------------------------------------------------- online: Openverse (CC0 Freesound) and Wikimedia Commons
class Offline(Exception):
    pass


def _get(url, timeout=30, referer=None, headers_out=None):
    h = {'User-Agent': UA}
    if referer:
        h['Referer'] = referer
    req = urllib.request.Request(url, headers=h)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            if headers_out is not None:
                headers_out.update({k.lower(): v for k, v in r.headers.items()})
            return r.read()
    except urllib.error.HTTPError as ex:
        if headers_out is not None:
            headers_out.update({k.lower(): v for k, v in (ex.headers or {}).items()}, status=ex.code)
        if ex.code == 429:
            raise Offline('%s refused more requests for now (its limit is per network address and shared with others '
                          'on this network); the cache keeps working' % urllib.parse.urlsplit(url).netloc)
        raise Offline('HTTP %d from %s' % (ex.code, urllib.parse.urlsplit(url).netloc))
    except (urllib.error.URLError, OSError) as ex:
        raise Offline('cannot reach %s (%s). Allow it in Network access.' % (urllib.parse.urlsplit(url).netloc, ex))


def _quota(lib, src='openverse', **upd):
    """<source>/_search/quota.json: searches made today, what the server says is left, and a pause after a refusal"""
    d = os.path.join(lib, src, '_search'); os.makedirs(d, exist_ok=True)
    p = os.path.join(d, 'quota.json')
    q = json.load(open(p)) if os.path.isfile(p) else {}
    day = time.strftime('%Y-%m-%d', time.gmtime())
    if q.get('day') != day:
        q = {'day': day, 'searches': 0, 'paused_until': q.get('paused_until', 0)}
    if upd:
        q['searches'] += upd.pop('add', 0)
        q.update(upd)
        json.dump(q, open(p, 'w'))
    return q


def openverse_search(lib, query, kind='hit'):
    """-> list of CC0 Freesound results [{id, title, tags, url, filetype, filesize, duration, license, creator, page}].
    Cached per query and kind, so asking again costs no search. Openverse allows anonymous searches per network
    address (headers x-ratelimit-*); after a refusal no search is tried for an hour."""
    # No category filter: most Freesound field recordings (rain, wind, crowds) carry no category on Openverse, so
    # category=sound_effect hid nearly every ambience. Music and speech are dropped below instead.
    params = {'q': query, 'license': ','.join(OK_LICENCES), 'source': 'freesound', 'page_size': 20, 'mature': 'false'}
    if kind == 'hit':
        params['length'] = 'shortest'               # under 30 s; beds take any length
    key = hashlib.sha1(json.dumps(params, sort_keys=True).encode()).hexdigest()[:16]
    cp = os.path.join(lib, 'openverse', '_search', key + '.json')
    if os.path.isfile(cp):
        return json.load(open(cp, encoding='utf-8'))
    _paused(lib, 'openverse')
    hd = {}
    try:
        j = json.loads(_get(OPENVERSE + '?' + urllib.parse.urlencode(params), headers_out=hd))
    except Offline:
        if hd.get('status') == 429:
            ra = hd.get('retry-after')
            _quota(lib, add=1, paused_until=time.time() + (float(ra) if ra and ra.isdigit() else PAUSE['openverse']))
        raise
    except ValueError:
        raise Offline('api.openverse.org sent no search data; the cache keeps working')
    _quota(lib, add=1, left_today=hd.get('x-ratelimit-available-anon_sustained'))
    out = []
    for r in j.get('results') or []:
        if (r.get('license') or '').lower() not in OK_LICENCES or not r.get('url'):
            continue
        if (r.get('category') or 'sound_effect') != 'sound_effect' or set(words(r.get('title') or '')) & MUSIC_WORDS:
            continue                                # music, podcast, speech, pronunciation
        out.append({'src': 'openverse', 'id': r.get('id'), 'title': r.get('title') or '', 'tags': [t.get('name', '') for t in r.get('tags') or []],
                    'url': r['url'], 'filetype': (r.get('filetype') or os.path.splitext(urllib.parse.urlsplit(r['url']).path)[1].lstrip('.') or 'mp3').lower(),
                    'filesize': r.get('filesize') or 0, 'duration': (r.get('duration') or 0) / 1000.0,
                    'license': 'CC0 1.0' if r['license'].lower() == 'cc0' else 'Public Domain Mark 1.0',
                    'creator': r.get('creator') or '', 'page': r.get('foreign_landing_url') or ''})
    json.dump(out, open(cp, 'w', encoding='utf-8'), indent=0)
    return out


FILE_HOST = {'openverse': 'cdn.freesound.org', 'commons': 'upload.wikimedia.org'}


def fetch(lib, r):
    """download one search result into <source>/ with its .json beside it; -> path relative to the cache"""
    src = r.get('src', 'openverse')
    host = urllib.parse.urlsplit(r['url']).netloc
    if host != FILE_HOST[src] or urllib.parse.urlsplit(r['url']).scheme != 'https':
        raise Offline('skipped a result served from %s (only %s is used)' % (host, FILE_HOST[src]))
    ext = r['filetype'] if r['filetype'] in ('mp3', 'ogg', 'oga', 'opus', 'wav', 'flac') else 'mp3'
    ext = 'ogg' if ext in ('oga', 'opus') else ext
    d = os.path.join(lib, src); os.makedirs(d, exist_ok=True)
    name = re.sub(r'[^A-Za-z0-9]+', '_', r['title'])[:60].strip('_') or 'sound'
    base = os.path.join(d, '%s_%s' % (name, str(r['id'])[:8]))
    if not os.path.isfile(base + '.' + ext):
        data = _get(r['url'], 60)
        if len(data) > 25e6:
            raise Offline('skipped a %.0f MB file' % (len(data) / 1e6))
        open(base + '.' + ext + '.part', 'wb').write(data)
        os.replace(base + '.' + ext + '.part', base + '.' + ext)
        side = dict(r, fetched=time.time(), last_used=time.time())
        json.dump(side, open(base + '.json', 'w', encoding='utf-8'), indent=1)
    return os.path.relpath(base + '.' + ext, lib).replace('\\', '/')


openverse_fetch = fetch


def _paused(lib, src):
    q = _quota(lib, src)
    if time.time() < q.get('paused_until', 0):
        raise Offline('%s searches paused until %s UTC after it refused; the cache keeps working'
                      % (src, time.strftime('%H:%M', time.gmtime(q['paused_until']))))


# title words that mark music or speech; not loop, recording, track, march, bass or house, which name sound effects
# and ambiences too (rain loop, field recording, train track, marching feet, bass boom, house at night)
MUSIC_WORDS = set('song music musical melody symphony orchestra piano guitar drum beat album remix techno '
                  'jazz anthem hymn opera choir sings singing sung lyrics interview speech lecture podcast '
                  'pronunciation pronounce'.split())


def _clean(html):
    return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', html or '')).strip()


def commons_search(lib, query, kind='hit'):
    """-> list of public-domain Commons audio files, same fields as openverse_search plus src='commons'.
    Only files whose licence on the file page reads CC0 or Public domain are kept; music, speech and pronunciation
    recordings are dropped. Cached per query and kind."""
    params = {'action': 'query', 'format': 'json', 'formatversion': 2, 'generator': 'search',
              'gsrsearch': '%s filetype:audio' % query, 'gsrnamespace': 6, 'gsrlimit': 30,
              'prop': 'imageinfo', 'iiprop': 'url|size|mime|extmetadata',
              'iiextmetadatafilter': 'LicenseShortName|Artist|ImageDescription|Categories', 'maxlag': 5}
    key = hashlib.sha1(json.dumps([params, kind], sort_keys=True).encode()).hexdigest()[:16]
    cp = os.path.join(lib, 'commons', '_search', key + '.json')
    if os.path.isfile(cp):
        return json.load(open(cp, encoding='utf-8'))
    _paused(lib, 'commons')
    hd = {}
    try:
        j = json.loads(_get(COMMONS + '?' + urllib.parse.urlencode(params), headers_out=hd))
    except Offline:
        if hd.get('status') in (429, 503):
            _quota(lib, 'commons', add=1, paused_until=time.time() + PAUSE['commons'])
        raise
    except ValueError:
        raise Offline('commons.wikimedia.org sent no search data; the cache keeps working')
    _quota(lib, 'commons', add=1)
    out = []
    for pg in (j.get('query') or {}).get('pages') or []:
        ii = (pg.get('imageinfo') or [{}])[0]
        m = ii.get('extmetadata') or {}
        lic = _clean((m.get('LicenseShortName') or {}).get('value'))
        if not re.match(r'^(cc0|cc-zero|public domain|pd)\b', lic, re.I):
            continue
        title = re.sub(r'^File:', '', pg.get('title') or '')
        desc = _clean((m.get('ImageDescription') or {}).get('value'))[:300]
        cats = _clean((m.get('Categories') or {}).get('value')).replace('|', ' ')
        if set(words(title)) & MUSIC_WORDS or (set(words(cats)) & {'music', 'songs', 'speech', 'pronunciation', 'spoken'}):
            continue
        url = ii.get('url') or ''
        ext = os.path.splitext(urllib.parse.urlsplit(url).path)[1].lstrip('.').lower()
        if not url or ext not in ('mp3', 'ogg', 'oga', 'opus', 'wav', 'flac'):
            continue
        out.append({'src': 'commons', 'id': 'c%s' % pg.get('pageid'), 'title': os.path.splitext(title)[0],
                    'tags': list(words(desc + ' ' + cats))[:40], 'url': url, 'filetype': ext,
                    'filesize': ii.get('size') or 0, 'duration': float(ii.get('duration') or 0),
                    'license': 'CC0 1.0' if re.match(r'cc', lic, re.I) else 'Public domain',
                    'creator': _clean((m.get('Artist') or {}).get('value'))[:80],
                    'page': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote((pg.get('title') or '').replace(' ', '_'))})
    json.dump(out, open(cp, 'w', encoding='utf-8'), indent=0)
    return out


def search(lib, query, kind='hit'):
    """Openverse first, then Commons when Openverse refuses or returns nothing; -> (results, notes)"""
    notes, res = [], []
    for fn in (openverse_search, commons_search):
        try:
            res = fn(lib, query, kind)
        except Offline as ex:
            notes.append(str(ex)); continue
        if res:
            break
    return res, notes


# ---------------------------------------------------------------- Kenney packs (one-off starter set)
def kenney(lib, packs=KENNEY_PACKS, log=print):
    d = os.path.join(lib, 'kenney'); os.makedirs(d, exist_ok=True)
    for slug in packs:
        dest = os.path.join(d, slug)
        if os.path.isdir(dest):
            log('have %s' % slug); continue
        page_url = 'https://kenney.nl/assets/' + slug
        try:                                   # the site's own free download: page -> signed link -> zip
            page = _get(page_url).decode('utf-8', 'replace')
            did = re.search(r"data-download-id='([0-9a-f]+)'", page)
            if not did:
                log('%s: no download on its page' % slug); continue
            link = json.loads(_get('https://kenney.nl/download-link/' + did.group(1), referer=page_url)).get('url', '')
            if urllib.parse.urlsplit(link).netloc != 'kenney.nl':
                log('%s: unexpected download link' % slug); continue
            data = _get(link, 120, referer=page_url)
        except Offline as ex:
            log('%s: %s' % (slug, ex)); continue
        tmp = os.path.join(d, '_' + slug + '.zip')
        open(tmp, 'wb').write(data)
        os.makedirs(dest)
        with zipfile.ZipFile(tmp) as z:        # only sounds and the licence; never a path outside dest
            for m in z.infolist():
                nm = os.path.basename(m.filename)
                if m.is_dir() or not nm or not (nm.lower().endswith(AUDIO_EXT) or nm.lower() == 'license.txt'):
                    continue
                with z.open(m) as src, open(os.path.join(dest, nm), 'wb') as out:
                    shutil.copyfileobj(src, out)
        os.remove(tmp)
        log('%s: %d sounds' % (slug, sum(n.lower().endswith(AUDIO_EXT) for n in os.listdir(dest))))
    build(lib, log=log)


def write_source_files(lib):
    for d, s in SOURCES.items():
        os.makedirs(os.path.join(lib, d), exist_ok=True)
        json.dump(s, open(os.path.join(lib, d, 'SOURCE.json'), 'w', encoding='utf-8'), indent=1)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description='SFX cache: kenney | index | status | prune')
    ap.add_argument('cmd', choices=['kenney', 'index', 'status', 'prune'])
    ap.add_argument('--lib', default=DEFAULT_LIB)
    ap.add_argument('--rebuild', action='store_true')
    a = ap.parse_args()
    write_source_files(a.lib)
    if a.cmd == 'kenney':
        kenney(a.lib)
    elif a.cmd == 'index':
        build(a.lib, a.rebuild)
    elif a.cmd == 'prune':
        prune(a.lib)
    else:
        idx = build(a.lib)
        by = {}
        for f in idx['files']:
            by.setdefault(f['source'], [0, 0]); by[f['source']][0] += 1; by[f['source']][1] += len(f['regions'])
        print('cache %s: %.1f MB of %.0f MB cap' % (a.lib, cache_mb(a.lib), CAP_MB))
        for k, (nf, nr) in sorted(by.items()):
            print('  %-10s %5d files %6d sounds' % (k, nf, nr))
        for src in ('openverse', 'commons'):
            for route, nm in (('', 'quota.json'), (' via Colab', 'quota_colab.json')):   # sfx_pick.py --via colab
                qp = os.path.join(a.lib, src, '_search', nm)
                if not route:
                    q = _quota(a.lib, src)
                elif os.path.isfile(qp):
                    q = json.load(open(qp))
                else:
                    continue
                print('  %s searches%s on %s: %d%s%s' % (src, route, q.get('day', 'today'), q.get('searches', 0),
                      ' (server says %s left)' % q['left_today'] if q.get('left_today') is not None else '',
                      ' paused until %s UTC' % time.strftime('%H:%M', time.gmtime(q['paused_until'])) if time.time() < q.get('paused_until', 0) else ''))
