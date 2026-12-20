"""Check the ElevenLabs v4 script (script block 2) against the user's audio-tag rule (USER_RULES section 1, 2026-12-20).
    python tools/script_tags.py episodes/<name>/voice/elevenlabs_script.txt
FAIL: sentence 1 has no tag; a banned low-energy/sad tag, [gasps] or a sound-effect tag; the same tag twice in a row; the last
sentence's tag is not upbeat, ironic or amused; more than 2 sentences in a row with no tag; two ALL CAPS words in one sentence.
WARN: ALL CAPS words on more than about one line in five (the rule: sparingly). Exit code 1 on any FAIL."""
import re, sys

BANNED = r"sigh|drawn[ -]?out|quiet|sad|tired|whisper|gasp|sob|cry|crying|weep|mourn|somber|sombre|melanchol|exhaust|weary|depress|gloom"
FOLEY = (r"footstep|door|slam|knock|thud|bang|crash|splash|clap|applause|explosion|engine|horn|bell|ring|wind|rain|thunder|"
         r"music|whoosh|creak|click|beep|siren|crowd|laughter track|sound effect|sfx")
FINAL_OK = r"sarcas|ironic|iron|playful|chuckl|amused|laugh|grin|smirk|cheeky|smug|upbeat|teasing|wry|cheer|delight|triumph|proud|giggl"
HOOK_OK = r"excit|energ|amaz|startl|rush|urgent|hype|thrill|baffl|shock|astonish|bold|loud|wild|frantic|eager|playful|curious|intrigu|dramatic|fast|speed|punchy|bright"
# words that are fine in all caps: short acronyms
CAPS_FINE = {"I", "A", "OK", "TV", "USA", "UK", "US", "AM", "PM"}

def sentences(text):
    """split into sentences; a tag after a sentence end belongs to the next sentence"""
    body = re.sub(r"\s+", " ", text).strip()
    parts = re.split(r"(?<=[.!?])\s+(?=\[|[A-Z\"'])", body)
    return [p.strip() for p in parts if p.strip()]

def main(path):
    t = open(path, encoding="utf-8").read()
    S = sentences(t); R = []
    if not S: print("FAIL no text in %s" % path); return 1
    tags_of = [re.findall(r"\[([^\]]+)\]", s) for s in S]
    lead_tag = [(tg[0] if tg and s.startswith("[") else None) for s, tg in zip(S, tags_of)]
    # 1. opening hook tag
    if not lead_tag[0]: R.append(("FAIL", "sentence 1 does not start with a tag: %r" % S[0][:60]))
    elif not re.search(HOOK_OK, lead_tag[0], re.I): R.append(("WARN", "sentence 1 tag [%s] may not read as high-energy" % lead_tag[0]))
    # 2. banned and foley tags, anywhere
    for i, tg in enumerate(tags_of, 1):
        for x in tg:
            if re.search(BANNED, x, re.I): R.append(("FAIL", "sentence %d: banned low-energy/sad tag [%s]" % (i, x)))
            elif re.search(FOLEY, x, re.I) and not re.search(r"speed|pace|voice", x, re.I): R.append(("FAIL", "sentence %d: sound-effect tag [%s] (foley is added in post)" % (i, x)))
    # 3. same tag back to back
    flat = [(i, x.strip().lower()) for i, tg in enumerate(tags_of, 1) for x in tg]
    for (i, a), (j, b) in zip(flat, flat[1:]):
        if a == b: R.append(("FAIL", "the same tag [%s] twice in a row (sentences %d and %d)" % (a, i, j)))
    # 4. a tag every 1-2 sentences
    run = 0
    for i, tg in enumerate(tags_of, 1):
        run = 0 if tg else run + 1
        if run > 2: R.append(("FAIL", "sentences %d-%d: three sentences in a row with no tag" % (i - 2, i)))
    # 5. final twist tag
    last = next((tg for tg in reversed(tags_of) if tg), None)
    if not tags_of[-1] and not (len(S) > 1 and tags_of[-2]): R.append(("FAIL", "the last line has no tag of its own (the twist must land on an upbeat, ironic or amused tag)"))
    elif not re.search(FINAL_OK, (tags_of[-1] or last)[-1], re.I): R.append(("FAIL", "the last line's tag [%s] is not upbeat, ironic or amused" % (tags_of[-1] or last)[-1]))
    # 6. caps
    caps_lines = 0
    for i, s in enumerate(S, 1):
        words = re.findall(r"\b[A-Z][A-Z']{1,}\b", re.sub(r"\[[^\]]*\]", "", s))
        words = [w for w in words if w not in CAPS_FINE]
        if len(words) > 1: R.append(("FAIL", "sentence %d: %d ALL CAPS words (%s); one at most" % (i, len(words), ", ".join(words))))
        caps_lines += bool(words)
    if caps_lines > max(1, len(S) // 5): R.append(("WARN", "ALL CAPS on %d of %d sentences: use it sparingly" % (caps_lines, len(S))))
    for st, m in R: print("%-4s %s" % (st, m))
    bad = any(r[0] == "FAIL" for r in R)
    print("RESULT: %s (%d sentences, %d tags)" % ("FAIL" if bad else "PASS", len(S), len(flat)))
    return 1 if bad else 0

if __name__ == "__main__":
    if len(sys.argv) != 2: sys.exit(__doc__)
    sys.exit(main(sys.argv[1]))
