"""Automatic SFX picker: turns the episode's sound events into real CC0 samples placed on their frames.

The sound-designer writes WHAT is heard and WHEN (film.json "sound": [{at, name, gain}] -> out/plan/sound_events.json,
names such as sheet_metal_clang, belly_laugh, airfield_wind_engines_ticking). This tool picks WHICH sample: it searches
the local cache (tools/sfx_library.py), fetches what is missing online (Openverse's CC0 Freesound sounds, then Wikimedia Commons public-domain audio; only the best
match per sound), prefers a sound not used yet (a one-shot may repeat only when nothing else fits; a place that comes
back keeps its own bed), and places each one so its attack (or, for whooshes and risers, its peak) lands on the event time.

    python tools/sfx_pick.py search "wooden door slam" [--bed] [-n 8] [--offline | --via colab]
    python tools/sfx_pick.py plan episodes/<n>/out/plan/sound_events.json --words episodes/<n>/voice/words.json \
        --out episodes/<n>/sound/sfx_plan.json [--voice episodes/<n>/voice/voice.wav] [--offline | --via colab]
    python tools/sfx_pick.py render episodes/<n>/sound/sfx_plan.json --out episodes/<n>/sound/stem_sfx.wav \
        [--voice episodes/<n>/voice/voice.wav --mix episodes/<n>/sound/mix.wav]

plan writes sfx_plan.json (one row per event: file, licence, where in the file, where on the timeline, gain, the next
two candidates) and sfx_plan.md (the cue sheet with every source). render cuts, fades and levels the clips into one
48 kHz stereo SFX stem; with --voice and --mix it also writes the voice + SFX mix to the skill's rule (USER_RULES "NO
MUSIC"): -12 LUFS integrated, true peak below -1 dBTP (measured with ffmpeg ebur128 and printed).
Every clip's loudness is fixed on its way in (user 2026-12-16: quiet effects raised, loud ones tamed, all a little under
the voice): a one-shot is set so its loudest 400 ms sits 3.5 LU under the voice's loudness while it speaks, a bed
(ambience) 13 LU under it (integrated). While a word is spoken all effects step back 4 dB more (30 ms in, 150 ms out),
so a loud hit can never mask a word; between words they are back. A raised clip does not raise its hiss: its own quiet
tail is cut and anything 45 dB under its peak is gated. An event's own "gain" (dB) is added on top.
Kinds come from the event name: a name with a bed word (ambience, wind, rain, crowd, birds, room tone, traffic, ...)
is a bed and runs until the next bed or the end (beds that start at the same time are layers of one place, and run
together; a bed overlaps the next one by 0.45 s so places blend); every other name is a one-shot.
An event may also carry "pan" (-1 left .. +1 right) and "note" (what it is and why; copied to the cue sheet).

--via colab (user 2026-12-16): the online part runs on the user's own Google Colab runtime instead of this machine,
because Openverse and Wikimedia Commons count anonymous searches per network address and a shared cloud network
uses them up. The same code does it: this script and sfx_library.py are copied to a CPU Colab session (Colab CLI,
session $RC_COLAB_SESSION or "sfx", opened if not running), `sfx_pick.py fetch` runs there for every cue the cache
cannot match well, and the downloaded sounds, their licence sidecars and the search results come back into the same
cache, so each search is made once. Colab's own search allowance is tracked in <source>/_search/quota_colab.json.
Needs the Colab CLI signed in (`colab`); nothing else changes."""
import os, sys, json, argparse, subprocess, shutil, tarfile, tempfile, time
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sfx_library as L
import audio_level as A

BED_WORDS = {L.stem(w) for w in ('ambience ambient atmosphere background bed loop roomtone tone room wind breeze rain drizzle '
             'crowd walla audience birds forest jungle city street traffic engines engine hum drone night crickets insects '
             'ocean sea waves river stream creek fire crackling market storm office hall airfield cafe restaurant').split()}
PEAK_WORDS = {L.stem(w) for w in 'whoosh swoosh swish woosh riser rise flyby passby pass swipe swell'.split()}
HIT_LU, BED_LU = -3.5, -13.0                   # under the voice's loudness while speaking: one-shot (max momentary), bed (integrated)
DUCK_DB = 4.0                                  # every effect steps back this much more while a word is spoken
BLEND = 0.45                                   # s a bed runs past the next place's start, so places blend
GATE_DB = -45.0                                # parts of a clip this far under its own peak are muted (no hiss when raised)
HIT_MAX_S = 4.0
GOOD = 0.67                                    # local match at least this good, or fetch online
MIN = 0.34                                     # below this a sound is not used at all (a missing cue beats a wrong one)


def terms_of(name):
    ws = [w for w in L.words(name.replace('_', ' ')) if not w.isdigit()]
    return ws, [L.stem(w) for w in ws]


def want_kind(stems):
    return 'bed' if any(s in BED_WORDS for s in stems) else 'hit'


def text_score(stems, doc_words):
    """weighted share of the query words the sound's text carries (a synonym counts half; sound words such as clang,
    laugh, whoosh weigh twice a plain object word), plus a little for a precise text"""
    doc = {L.stem(w) for w in doc_words}
    if not stems or not doc:
        return 0.0
    wt = [2.0 if s in L.SYN else 1.0 for s in stems]
    hit = sum(w * (1.0 if s in doc else (0.5 if L.SYN.get(s, set()) & doc else 0.0)) for s, w in zip(stems, wt))
    return hit / sum(wt) + 0.05 * min(1.0, hit / len(doc))


REUSE = 0.15                                   # score cost per earlier use of the same sound (variety first)


def rank_local(idx, stems, kind, used, n=10, prefer=None, skip=()):
    """best cached regions for a cue; used = {(path, region): times used}; prefer = this place's bed from before;
    skip = regions already playing at this moment (another layer of the same place)"""
    out = []
    for f in idx['files']:
        ts = text_score(stems, L.words(f['text']))
        if ts <= 0:
            continue
        loud = max(r['lufs_m_max'] for r in f['regions'])
        for i, r in enumerate(f['regions']):
            if (f['path'], i) in skip or (kind == 'bed' and r['kind'] == 'hit'):
                continue
            s = ts + (.5 if (f['path'], i) == prefer else -REUSE * used.get((f['path'], i), 0))
            if kind == 'hit':
                s += {'hit': .1, 'long': -.1, 'bed': -.4}[r['kind']] - .03 * max(0, r['dur'] - 2.5)
            else:
                s += {'bed': .15, 'long': 0, 'hit': -.6}[r['kind']] + (.05 if r['dur'] >= 20 else 0)
            if r['lufs_m_max'] < loud - 20:     # a faint leftover inside the file
                s -= .2
            if ts >= MIN:
                out.append((round(s, 3), ts, f, i))
    out.sort(key=lambda x: (-x[0], x[2]['path'], x[3]))
    return out[:n]


def online_queries(ws, stems):
    sound = [w for w, s in zip(ws, stems) if s in L.SYN or s in BED_WORDS or s in PEAK_WORDS]
    qs = [' '.join(ws), ' '.join(sound), ' '.join(sound[-2:]), ' '.join(sound[-1:])]
    seen, out = set(), []
    for q in qs:
        if q and q not in seen:
            seen.add(q); out.append(q)
    return out[:3]


def fetch_online(lib, ws, stems, kind, have_ids, log, refused=None):
    """search online (Openverse, then Wikimedia Commons) and download the best unfetched result; -> files fetched.
    A source that refuses (rate limit, no network) never stops the plan: its message goes to `refused` and the
    cue falls back to the cache."""
    for q in online_queries(ws, stems):
        res, notes = L.search(lib, q, kind)
        for n in notes:
            log('  %s' % n)
            if refused is not None:
                refused.add(n)
        if not res and len(notes) == 2:
            return 0
        ok = []
        for r in res:
            # Openverse's filesize is the Freesound original; the file fetched is its small mp3 preview, so the size
            # check is for Commons only (sfx_library.fetch refuses anything over 25 MB in any case)
            if str(r['id']) in have_ids or (r.get('src') == 'commons' and r['filesize'] > 15e6):
                continue
            d = r['duration'] or 0
            if kind == 'hit' and not (0.05 <= d <= 8):
                continue
            if kind == 'bed' and not (8 <= d <= 600):
                continue
            s = text_score(stems, L.words(r['title'] + ' ' + ' '.join(r['tags'])))
            s -= .02 * abs(d - (1.0 if kind == 'hit' else 45)) / (1.0 if kind == 'hit' else 30)
            ok.append((s, r))
        ok.sort(key=lambda x: -x[0])
        for s, r in ok[:2]:
            if s < 0.34:
                break
            try:
                L.fetch(lib, r)
                have_ids.add(str(r['id']))
                log('  fetched "%s" (%s, %.1f s) for "%s"' % (r['title'], r['license'], r['duration'], q))
                return 1
            except L.Offline as ex:
                log('  %s' % ex)
    return 0


def pick(lib, idx, name, used, have_ids, offline, log, kind=None, refused=None, prefer=None, skip=()):
    ws, stems = terms_of(name)
    kind = kind or want_kind(stems)
    c = rank_local(idx, stems, kind, used, prefer=prefer, skip=skip)
    if (not c or c[0][1] < GOOD) and not offline:
        if fetch_online(lib, ws, stems, kind, have_ids, log, refused):
            idx = L.load_index(lib)
            c = rank_local(idx, stems, kind, used, prefer=prefer, skip=skip)
    return idx, kind, c


def _have_ids(lib, idx):
    return {str((L.sidecar(os.path.join(lib, f['path'])) or {}).get('id')) for f in idx['files'] if f['source'] in ('openverse', 'commons')}


def _needs(idx, events):
    """the cues the cache cannot match well: [{name, kind}], each name once"""
    out, seen = [], set()
    for e in events:
        stems = terms_of(e['name'])[1]
        kind = e.get('kind') or want_kind(stems)
        c = rank_local(idx, stems, kind, {})
        if (not c or c[0][1] < GOOD) and (e['name'], kind) not in seen:
            seen.add((e['name'], kind)); out.append({'name': e['name'], 'kind': kind})
    return out


def fetch_needs(lib, needs, have_ids, log=print):
    """the online part alone (what --via colab runs on Colab): search and download for each need -> (fetched, refused)"""
    refused, n = set(), 0
    for i, nd in enumerate(needs):
        ws, stems = terms_of(nd['name'])
        log('[%d/%d] %s (%s)' % (i + 1, len(needs), nd['name'], nd['kind']))
        n += fetch_online(lib, ws, stems, nd['kind'], have_ids, log, refused)
    return n, sorted(refused)


COLAB_SESSION = os.environ.get('RC_COLAB_SESSION') or 'sfx'
QUOTA_COLAB = 'quota_colab.json'               # Colab's own allowance, kept beside this machine's quota.json


def _colab(*args, timeout=600):
    try:
        r = subprocess.run(['colab'] + list(args), capture_output=True, text=True, timeout=timeout,
                           env=dict(os.environ, COLUMNS='200'))
    except FileNotFoundError:
        raise L.Offline('the Colab CLI is not installed here (see INSTALL.md); the cache keeps working')
    except subprocess.TimeoutExpired:
        raise L.Offline('Colab did not answer within %d s; the cache keeps working' % timeout)
    if r.returncode:
        raise L.Offline('Colab: %s; the cache keeps working' % ((r.stderr or r.stdout).strip().splitlines() or ['failed'])[-1][:200])
    return r.stdout


def via_colab(lib, needs, have_ids, log=print):
    """run fetch_needs on the user's Colab and merge what it found into this cache -> (fetched, refused)"""
    if not needs:
        return 0, []
    if COLAB_SESSION not in _colab('sessions', timeout=120):
        log('opening Colab session %s (CPU)' % COLAB_SESSION)
        _colab('new', '-s', COLAB_SESSION, timeout=300)
    here = os.path.dirname(os.path.abspath(__file__))
    tmp = tempfile.mkdtemp(prefix='rcsfx_')
    try:
        json.dump({'needs': needs, 'have_ids': sorted(have_ids)}, open(os.path.join(tmp, 'job.json'), 'w'))
        with tarfile.open(os.path.join(tmp, 'in.tgz'), 'w:gz') as t:
            for f in ('sfx_pick.py', 'sfx_library.py', 'audio_level.py'):
                t.add(os.path.join(here, f), 'tools/' + f)
            t.add(os.path.join(tmp, 'job.json'), 'job.json')
            for src in ('openverse', 'commons'):     # earlier searches, so Colab never repeats one
                d = os.path.join(lib, src, '_search')
                for nm in (sorted(os.listdir(d)) if os.path.isdir(d) else []):
                    if nm == 'quota.json':
                        continue
                    t.add(os.path.join(d, nm), 'lib/%s/_search/%s' % (src, 'quota.json' if nm == QUOTA_COLAB else nm))
        _colab('upload', '-s', COLAB_SESSION, os.path.join(tmp, 'in.tgz'), '/content/rcsfx_in.tgz', timeout=300)
        open(os.path.join(tmp, 'remote.py'), 'w').write(REMOTE)
        log('searching on Colab for %d sounds' % len(needs))
        out = _colab('exec', '-s', COLAB_SESSION, '-f', os.path.join(tmp, 'remote.py'), '--timeout', '600', timeout=7200)
        for line in out.splitlines():
            if line.strip() and not line.startswith('RCSFX_'):
                log('  colab: ' + line.strip())
        if 'RCSFX_OK' not in out:
            raise L.Offline('the search on Colab did not finish; the cache keeps working')
        _colab('download', '-s', COLAB_SESSION, '/content/rcsfx_out.tgz', os.path.join(tmp, 'out.tgz'), timeout=1800)
        res = os.path.join(tmp, 'res'); os.makedirs(res)
        copied = []
        with tarfile.open(os.path.join(tmp, 'out.tgz')) as t:
            t.extractall(res, filter='data')
        for src in ('openverse', 'commons'):
            rd = os.path.join(res, 'lib', src)
            for root, dirs, names in os.walk(rd):
                for nm in names:
                    rel = os.path.relpath(os.path.join(root, nm), rd)
                    dst = os.path.join(lib, src, rel)
                    if rel == os.path.join('_search', 'quota.json'):
                        dst = os.path.join(lib, src, '_search', QUOTA_COLAB)
                    elif os.path.exists(dst):
                        continue
                    os.makedirs(os.path.dirname(dst), exist_ok=True)
                    shutil.copyfile(os.path.join(root, nm), dst)
                    copied.append((dst, os.path.getsize(os.path.join(root, nm))))
        for _ in range(30):                    # the shared project folder can show a new file late or short;
            if all(os.path.isfile(d) and os.path.getsize(d) == n for d, n in copied):   # measure only whole files
                break
            time.sleep(1)
        r = json.load(open(os.path.join(res, 'result.json')))
        return r['fetched'], r['refused']
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


REMOTE = r"""
import os, sys, json, shutil, subprocess, tarfile
W = '/content/rcsfx'
shutil.rmtree(W, ignore_errors=True); os.makedirs(W)
with tarfile.open('/content/rcsfx_in.tgz') as t:
    t.extractall(W, filter='data')
r = subprocess.run([sys.executable, W + '/tools/sfx_pick.py', 'fetch', W + '/job.json', '--lib', W + '/lib',
                    '--out', W + '/result.json'], capture_output=True, text=True)
print((r.stdout + r.stderr)[-6000:])
if r.returncode == 0:
    with tarfile.open('/content/rcsfx_out.tgz', 'w:gz') as t:
        t.add(W + '/lib', 'lib'); t.add(W + '/result.json', 'result.json')
    print('RCSFX_OK')
"""


def plan(events, lib, words=None, voice=None, offline=False, log=print, via=None):
    idx = L.load_index(lib)
    have_ids = _have_ids(lib, idx)
    refused = set()
    if via == 'colab' and not offline:         # the online part on Colab, then pick from the cache as usual
        try:
            n, rf = via_colab(lib, _needs(idx, events), have_ids, log)
            refused.update(rf)
            log('Colab fetched %d sounds' % n)
        except L.Offline as ex:
            refused.add(str(ex)); log(str(ex))
        idx = L.load_index(lib)
        have_ids = _have_ids(lib, idx)
    net = not offline and via != 'colab'       
    end = None
    if voice:
        end = L.probe(voice)[0]
    elif words:
        end = max(w['e'] for w in words) + 1.0
    events = sorted(events, key=lambda e: e['t'])
    end = max(end or 0, (events[-1]['t'] + 2.0) if events else 0)
    used, rows, bed_of, now = {}, [], {}, {}  # uses per region; each bed name's sound; regions playing at each time
    for e in events:
        k0 = e.get('kind') or want_kind(terms_of(e['name'])[1])
        idx, kind, c = pick(lib, idx, e['name'], used, have_ids, not net, log, e.get('kind'), refused,
                            prefer=bed_of.get(e['name']) if k0 == 'bed' else None, skip=now.get(e['t'], ()))
        if not c:
            why = 'no cached sound matched' + ('; online search was refused (see top)' if refused else
                                               '; offline run' if offline else '; nothing suitable online either')
            log('NO SOUND for %s at %.2f s (%s)' % (e['name'], e['t'], why))
            rows.append({'t': e['t'], 'name': e['name'], 'kind': kind, 'file': None, 'note': e.get('note', ''), 'why': why}); continue
        s, ts, f, i = c[0]
        r = f['regions'][i]
        used[(f['path'], i)] = used.get((f['path'], i), 0) + 1
        now.setdefault(e['t'], set()).add((f['path'], i))
        if kind == 'bed':
            bed_of.setdefault(e['name'], (f['path'], i))
        L.touch(lib, f['path'])
        stems = terms_of(e['name'])[1]
        sync = 'peak' if any(x in PEAK_WORDS for x in stems) else 'attack'
        start = r['start'] + (max(0.0, r['attack'] - 0.003) if kind == 'hit' and sync == 'attack' else 0.0)
        row = {'t': round(e['t'], 3), 'name': e['name'], 'kind': kind, 'sync': sync, 'gain': e.get('gain', 0),
               'pan': e.get('pan', 0), 'note': e.get('note', ''),
               'file': f['path'], 'title': f['title'], 'creator': f['creator'], 'licence': f['licence'], 'page': f['page'],
               'src_start': round(start, 3), 'src_dur': round(min(r['start'] + r['dur'] - start, HIT_MAX_S) if kind == 'hit' else r['dur'], 3),
               'loud_lufs': r['lufs_m_max'] if kind == 'hit' else r['lufs_i'], 'match': ts, 'score': s,
               'alternates': ['%s @%.2f' % (x[2]['path'], x[2]['regions'][x[3]]['start']) for x in c[1:3]]}
        if ts < GOOD:
            row['weak_match'] = True
        rows.append(row)
    beds = [r for r in rows if r['kind'] == 'bed' and r['file']]
    for b in beds:                             # a place's layers share a start; each runs until the next place starts
        nxt = [x['t'] for x in beds if x['t'] > b['t']]
        b['until'] = round(min(nxt) if nxt else end, 3)
    L.prune(lib, log=log)
    return {'end': round(end, 3), 'voice': voice, 'library': lib, 'speech': speech_spans(words), 'offline': offline,
            'via': via if not offline else None, 'online_refused': sorted(refused), 'cues': rows}


def speech_spans(words, gap=0.12):
    """[[start, end], ...] of the voice lines from words.json (words closer than `gap` s are one span)"""
    out = []
    for w in sorted(words or [], key=lambda w: w['s']):
        if out and w['s'] - out[-1][1] < gap:
            out[-1][1] = max(out[-1][1], w['e'])
        else:
            out.append([w['s'], w['e']])
    return [[round(a, 3), round(b, 3)] for a, b in out]


def cue_sheet(p):
    L_ = ['# SFX cue sheet (tools/sfx_pick.py)', '',
          'Every sound is a real recording, CC0 or public domain: free for any use, monetized YouTube included, no credit needed.',
          'Weak matches (fewer than two thirds of the words found) are marked; rename the event or check them by ear.', '']
    if p.get('offline'):
        L_ += ['Offline run (--offline): only sounds already in the cache were used.', '']
    elif p.get('via') == 'colab' and not p.get('online_refused'):
        L_ += ['Online search ran on Colab (--via colab).', '']
    elif p.get('online_refused'):
        L_ += ['**Online search was refused during this run**, so missing or weak cues used only the cache '
               '(Kenney packs and earlier downloads). Run plan again later to fill them; nothing else needs changing.']
        L_ += ['- ' + n.replace('|', '/') for n in p['online_refused']] + ['']
    L_ += ['| t (s) | event | kind | what and why | sound | licence | from |', '|---|---|---|---|---|---|---|']
    for r in p['cues']:
        note = (r.get('note') or '').replace('|', '/')
        if not r['file']:
            L_.append('| %.2f | %s | %s | %s | NONE FOUND (%s) | | |' % (r['t'], r['name'], r['kind'], note,
                                                                     r.get('why', 'no match'))); continue
        L_.append('| %.2f | %s%s | %s | %s | %s (%s @%.2f s) | %s | %s %s |' % (
            r['t'], r['name'], ' (weak match)' if r.get('weak_match') else '', r['kind'], note, r['title'], r['file'],
            r['src_start'], r['licence'], r['creator'], r['page']))
    return '\n'.join(L_) + '\n'


# ---------------------------------------------------------------- render
def _fade(x, fi, fo):
    fi, fo = min(fi, len(x) // 2), min(fo, len(x) // 2)
    if fi:
        x[:fi] *= np.linspace(0, 1, fi)[:, None]
    if fo:
        x[-fo:] *= (np.linspace(1, 0, fo) ** 2)[:, None]
    return x


def _loop(x, n, xf):
    if len(x) >= n:
        return x[:n]
    out = x.copy()
    ramp = np.linspace(0, 1, xf)[:, None]
    while len(out) < n:
        nxt = x.copy()
        out[-xf:] = out[-xf:] * (1 - ramp) + nxt[:xf] * ramp
        out = np.concatenate([out, nxt[xf:]])
    return out[:n]


def _gate(x, sr=L.SR):
    """mute what lies GATE_DB under the clip's own peak (10 ms envelope, 20 ms ramps), so raising a quiet clip
    does not raise its background hiss"""
    e = L.env_db(x.mean(1), sr // 100)
    keep = (e > e.max() + GATE_DB).astype(float)
    g = np.repeat(keep, sr // 100)[:len(x)]
    g = np.r_[g, np.full(len(x) - len(g), g[-1] if len(g) else 1.0)]
    k = int(.02 * sr)
    g = np.convolve(g, np.ones(k) / k, 'same')
    return x * g[:, None]


def _speech_mask(spans, n, SR):
    m = np.zeros(n, bool)
    for a, b in spans or []:
        m[int(a * SR):int(b * SR)] = True
    return m


def render(p, out, voice=None, mix=None, voice_ref=None, log=print):
    SR = L.SR
    n = int((p['end'] + 0.5) * SR)
    v = None
    voice = voice or p.get('voice')
    if voice:
        v = L.decode(voice, ch=2)
        n = max(n, len(v))
    stem = np.zeros((n, 2))
    talk = _speech_mask(p.get('speech'), n, SR)
    if v is not None:
        vt = v[talk[:len(v)]] if talk[:len(v)].sum() > SR else v
        voice_ref = A.loudness(vt)[0]          # the voice's loudness while it speaks
    voice_ref = voice_ref if voice_ref is not None else -16.0
    duck = np.ones(n)
    if talk.any():                             # word ducking: down 4 dB within 30 ms of a word, back over 150 ms after it
        d = talk.astype(float)
        a = np.convolve(d, np.ones(int(.03 * SR)) / int(.03 * SR), 'same')     # 15 ms early, 30 ms ramp in
        k = int(.15 * SR)
        rel = np.convolve(d, np.r_[np.zeros(k), np.ones(k)] / k, 'same')       # holds 150 ms after the word, ramps out
        duck = 10 ** (-DUCK_DB * np.clip(np.maximum(a, rel), 0, 1) / 20)
    for r in p['cues']:
        if not r['file']:
            continue
        src = os.path.join(p['library'], r['file'])
        if r['kind'] == 'bed':
            need = max(0.5, r['until'] - r['t'] + (BLEND if r['until'] < p['end'] else 0))
            x = L.decode(src, r['src_start'], r['src_dur'], ch=2)
            x = _fade(_loop(x, int(need * SR), int(.5 * SR)), int(.3 * SR), int(.6 * SR))
            target = voice_ref + BED_LU + r['gain']
            have = A.loudness(x)[0]
            at = int(r['t'] * SR)

        else:
            x = L.decode(src, r['src_start'], r['src_dur'], ch=2)
            x = _fade(x, 96, min(int(.03 * SR), len(x) // 4) if r['src_dur'] < HIT_MAX_S else int(.25 * SR))
            x = _gate(x)
            target = voice_ref + HIT_LU + r['gain']
            have = A.loudness(x)[1]
            off = 0
            if r['sync'] == 'peak':
                e = L.env_db(x.mean(1), SR // 100)
                off = int(np.argmax(e)) * (SR // 100)
            at = int(r['t'] * SR) - off
        g = 10 ** ((target - have) / 20)
        if at < 0:
            x, at = x[-at:], 0
        m = min(len(x), n - at)
        if m > 0:
            pn = float(r.get('pan') or 0)       # equal-power pan
            lr = np.array([np.cos((pn + 1) * np.pi / 4), np.sin((pn + 1) * np.pi / 4)]) * np.sqrt(2)
            stem[at:at + m] += x[:m] * g * duck[at:at + m, None] * lr
            r['level_db'] = round(20 * np.log10(g), 1)
    _write(out, stem)
    li, lm = A.loudness(stem)
    log('SFX stem %s: %.1f LUFS integrated, %.1f max momentary, voice reference %.1f' % (out, li, lm, voice_ref))
    if mix and v is not None:
        mx = stem.copy(); mx[:len(v)] += v
        y, m = A.master(mx, log=log)           # -12 LUFS integrated, true peak below -1 dBTP (tools/audio_level.py)
        _write(mix, y)
        log('mix %s: %.2f LUFS integrated, true peak %.2f dBTP (ffmpeg ebur128)' % ((mix,) + A.measure_file(mix)))
        return m


def _write(path, x):
    """write 48 kHz stereo 24-bit wav"""
    os.makedirs(os.path.dirname(os.path.abspath(path)) or '.', exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f64le', '-ar', str(L.SR), '-ac', '2', '-i', '-',
                    '-c:a', 'pcm_s24le', path], input=np.ascontiguousarray(x, np.float64).tobytes(), check=True)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description='automatic SFX picker: search | plan | render | fetch')
    sp = ap.add_subparsers(dest='cmd', required=True)
    a1 = sp.add_parser('search'); a1.add_argument('query'); a1.add_argument('--bed', action='store_true')
    a1.add_argument('-n', type=int, default=8)
    a2 = sp.add_parser('plan'); a2.add_argument('events'); a2.add_argument('--words'); a2.add_argument('--voice')
    a2.add_argument('--out', required=True)
    for a in (a1, a2):
        a.add_argument('--offline', action='store_true')
        a.add_argument('--via', choices=['colab'], help='run the online part on the Colab runtime')
    a3 = sp.add_parser('render'); a3.add_argument('plan'); a3.add_argument('--out', required=True)
    a3.add_argument('--voice'); a3.add_argument('--mix')
    a4 = sp.add_parser('fetch', help='online part only, for a job file (what --via colab runs on Colab)')
    a4.add_argument('job'); a4.add_argument('--out', required=True)
    for a in (a1, a2, a4):
        a.add_argument('--lib', default=L.DEFAULT_LIB)
    a = ap.parse_args()
    if a.cmd in ('search', 'plan'):
        L.write_source_files(a.lib)
    if a.cmd == 'fetch':
        job = json.load(open(a.job, encoding='utf-8'))
        n, rf = fetch_needs(a.lib, job['needs'], set(job['have_ids']))
        json.dump({'fetched': n, 'refused': rf}, open(a.out, 'w', encoding='utf-8'))
        print('fetched %d sounds%s' % (n, ('; refused: ' + ' / '.join(rf)) if rf else ''))
    elif a.cmd == 'search':
        idx = L.load_index(a.lib)
        have = _have_ids(a.lib, idx)
        kind0 = 'bed' if a.bed else None
        if a.via == 'colab' and not a.offline:
            try:
                n, rf = via_colab(a.lib, _needs(idx, [{'name': a.query, 'kind': kind0}] if kind0 else [{'name': a.query}]), have)
                print('Colab fetched %d%s' % (n, ('; ' + ' / '.join(rf)) if rf else ''))
            except L.Offline as ex:
                print(ex)
            idx = L.load_index(a.lib)
        idx, kind, c = pick(a.lib, idx, a.query, {}, have, a.offline or a.via == 'colab', print, kind0)
        for s, ts, f, i in c[:a.n]:
            r = f['regions'][i]
            print('%.2f  %-4s %5.2fs @%6.2f  %s  [%s]' % (s, r['kind'], r['dur'], r['start'], f['path'], f['title'][:50]))
        if not c:
            print('nothing found for "%s"' % a.query)
    elif a.cmd == 'plan':
        ev = json.load(open(a.events, encoding='utf-8'))
        ws = json.load(open(a.words, encoding='utf-8')) if a.words else None
        p = plan(ev, a.lib, ws, a.voice, a.offline, via=a.via)
        json.dump(p, open(a.out, 'w', encoding='utf-8'), indent=1)
        md = os.path.splitext(a.out)[0] + '.md'
        open(md, 'w', encoding='utf-8').write(cue_sheet(p))
        miss = [r['name'] for r in p['cues'] if not r['file']]
        weak = [r['name'] for r in p['cues'] if r.get('weak_match')]
        print('%d events: %d placed, %d weak, %d missing -> %s, %s' % (len(p['cues']), len(p['cues']) - len(miss), len(weak), len(miss), a.out, md))
        if miss:
            print('missing: ' + ', '.join(miss))
        if weak:
            print('weak: ' + ', '.join(weak))
    else:
        render(json.load(open(a.plan, encoding='utf-8')), a.out, a.voice, a.mix)
