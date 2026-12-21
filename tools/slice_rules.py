"""Cut the two rule books into the files the crew reads, so nobody has to read 330 KB to find its rules.
    python tools/slice_rules.py      # writes rules/dept/<department>.md + INDEX.md, rules/steps/NN_<step>.md + MAP.md, rules/USER_RULES.md
Masters: USER_RULES.md (the user's rules) and SKILL_BOOK.md (the how-to book, until 2026-12-18 the text of SKILL.md). Everything here is
GENERATED: never edit the output; change a master (or rules/steps/STEPS.json for the step list) and run this again
(tools/refresh_installed_skill.py runs it too). Then run python tools/check_rule_coverage.py: every paragraph of both masters must land
in a step file or a department slice.
- A department slice = the core (Rule 1, Rule 2, section 11 lean pipeline and token rules) + the whole USER_RULES sections the department
  owns + single rules from other sections that name the department's subject + the SKILL_BOOK sections mapped to it (BOOK below).
- A step file = the step's header from STEPS.json (agents, what it does, its gate) + the USER_RULES and SKILL_BOOK sections mapped to the
  step (USER_STEPS and BOOK below), moved word for word. A SKILL_BOOK section that BOOK does not name goes to 00_start with a warning:
  add it to BOOK.
Rule from the user, 2026-11-15 ("how we can optimized that is not burn too much tokes and quicker to make", "yes please do"); steps and
book slices added 2026-12-18 (the user: "build these stuff you said work best together")."""
import os, re, datetime, json, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "USER_RULES.md"); OUT = os.path.join(ROOT, "rules", "dept")
text = open(SRC, encoding="utf-8").read()
parts = re.split(r"(?m)^(?=## )", text)
head = parts[0]; secs = {}
for p in parts[1:]:
    title = p.split("\n", 1)[0]
    m = re.match(r"## (RULE NO\. 1|HARD RULE NO\. 2|\d+b?)\b", title)
    key = {"RULE NO. 1": "R1", "HARD RULE NO. 2": "R2"}.get(m.group(1), m.group(1)) if m else title[:20]
    secs[key] = p
CORE = ["R1", "R2", "11"]
# department -> (whole sections, words that pull single rules out of the other sections)
DEPT = {
    "writer":            (["1", "2"], r"script|voice|narrat|hook|word count|caption"),
    "rick-researcher":   (["6b"], r"reference|rick's frame|study"),
    "set-builder":       (["2", "3", "8"], r"\bset\b|sets\b|world|place|prop"),
    "props-hero":        (["2", "3", "8"], r"prop|hero object|held|grip"),
    "background-painter": (["3"], r"sky|cloud|backdrop|background|haze|horizon"),
    "3d-designer":       (["3", "8"], r"blender|material|model|texture"),
    "character-artist":  (["4"], r"character|costume|cast|view\b|hat|hair"),
    "animator":          (["2", "5", "10"], r"pose|move|motion|acting|face|feet|hand"),
    "camera-director":   (["2", "6", "6b", "10"], r"camera|lens|shot|frame edge|close-up|take\b|transition"),
    "lighting-director": (["3"], r"light|shadow|colour|color|grade|saturation|night|dusk|dawn"),
    "vfx-artist":        (["6"], r"effect|vfx|dust|spark|glow|smoke|highlight|impact"),
    "sound-designer":    ([], r"sound|sfx|mix|loud|ambien|voice"),
    "look-finisher":     (["8"], r"blender|runpod|render|material|lock"),
    "editor-compositor": (["7"], r"caption|grade|join|cut\b|blend|loop|export|final"),
    "storyboard-judge":  (["7"], r"judge|score|proof"),
    "studio-director":   (["7"], r"judge|proof|gate|before the user"),
    "stretch-builder":   (["2", "6", "10"], r"pose|move|motion|camera|close-up|frame edge|render|sheet|prop|hit\b"),
    "lead":              (list(secs), r"$^"),
}
def rules_of(sec):
    """split a section into its heading and its single rules (a rule = a top-level bullet with its sub-lines)"""
    lines = sec.split("\n"); out = []; cur = None
    for ln in lines[1:]:
        if re.match(r"- |\d+\. |\*\*|[A-Z]", ln) and not ln.startswith("  "):
            if cur: out.append(cur)
            cur = ln
        elif cur is not None: cur += "\n" + ln
    if cur: out.append(cur)
    return lines[0], out

# ---- SKILL_BOOK.md, cut into its ## and ### sections -------------------------------------------------------------------------
BOOK_SRC = os.path.join(ROOT, "SKILL_BOOK.md")
def blocks(txt):
    """[(heading or '', text)] cut at every ## and ### heading; the text before the first heading is the block ''"""
    lines = txt.split("\n"); cut = [i for i, l in enumerate(lines) if re.match(r"#{2,3} ", l)]
    out = [("", "\n".join(lines[:cut[0]]))] if cut and cut[0] else []
    for k, i in enumerate(cut):
        out.append((re.sub(r"^#+ ", "", lines[i]), "\n".join(lines[i:cut[k + 1] if k + 1 < len(cut) else len(lines)])))
    return out
book = open(BOOK_SRC, encoding="utf-8").read()
BOOK_BLOCKS = blocks(book)
# SKILL_BOOK section (start of its heading) -> (step ids, departments). Every section is here; a new one goes to 00_start until added.
BOOK = [
    ("", ["start"], []),
    ("LIGHT, MICRO MOTION, AIR LIFE, STUDIO MOTION", ["polish"], ["animator", "lighting-director", "vfx-artist", "set-builder"]),
    ("FIRST COMPLETE VIDEO REVIEW", ["board", "review"], ["studio-director"]),
    ("WORKING RULES", ["start"], []), ("Finish the whole job", ["start"], []),
    ("Steps that need NO OK from the user", ["start"], []), ("Steps that ALWAYS need the user's OK first", ["start"], []),
    ("When to split work across agents", ["start"], []), ("This pipeline code is ours", ["start"], []),
    ("Reports to THE USER", ["start"], []), ("How rules are written here", ["start"], []),
    ("THE LEAN PIPELINE AND THE TOKEN RULES", ["start"], []),
    ("THE PIPELINE (audit 2026-11-09", ["start"], []),
    ("One file: `episodes/<name>/film.json`", ["film_plan"], ["camera-director"]),
    ("The stages (each gate must pass", ["start"], []),
    ("THE CREW: one agent per department", ["start"], ["studio-director"]),
    ("Characters: the 2D vector puppets", ["look_cast"], ["character-artist", "animator"]),
    ("Character views: front, 3/4, side, back", ["look_cast"], ["character-artist"]),
    ("Character movement: always funny", ["polish"], ["animator"]),
    ("Camera: one idea per film", ["film_plan"], ["camera-director"]),
    ("Effects that are always on", ["blender"], ["vfx-artist", "look-finisher"]),
    ("Cinematic rules", ["film_plan"], ["camera-director", "lighting-director", "set-builder"]),
    ("Rick finish and words in the world", ["sets"], ["set-builder", "props-hero", "editor-compositor"]),
    ("Rick camera and set build", ["film_plan", "sets"], ["camera-director", "set-builder"]),
    ("Real models, detailed landscape, natural colour", ["sets"], ["set-builder", "background-painter", "3d-designer"]),
    ("HARD RULE: nothing generic passes", ["start"], []),
    ("Premium detail in everything", ["sets"], ["set-builder", "props-hero"]),
    ("Motion library plays in the film kit", ["polish"], ["animator"]),
    ("No teleport, no morphing", ["polish"], ["animator", "editor-compositor"]),
    ("Follow the reference camera move", ["reference"], ["camera-director", "rick-researcher"]),
    ("Rick reference lessons", ["reference"], ["rick-researcher", "camera-director"]),
    ("Blender never weaker than the storyboard", ["blender"], ["3d-designer", "look-finisher"]),
    ("Full body form and real sound effects", ["sound"], ["animator", "sound-designer"]),
    ("Long cloth moves with the body", ["polish"], ["animator"]),
    ("Camera movement, always", ["film_plan"], ["camera-director"]),
    ("Hands on objects, marching crowds, grass", ["polish"], ["animator", "props-hero", "set-builder"]),
    ("Body mechanics, contact and grounding", ["polish"], ["animator"]),
    ("Character acting and micro-expressions", ["polish"], ["animator"]),
    ("Universal visual comedy and gag system", ["polish"], ["animator", "writer"]),
    ("Story-driven world building", ["sets"], ["set-builder", "background-painter", "props-hero"]),
    ("Production-ready 3D materials", ["blender"], ["3d-designer", "look-finisher"]),
    ("Character personality, psychology", ["look_cast"], ["character-artist", "animator", "writer"]),
    ("Universal cinematic director, internal look test", ["look_test", "review"], ["studio-director", "storyboard-judge", "camera-director", "vfx-artist", "animator"]),
    ("Character presets", ["look_cast"], ["character-artist"]),
    ("Short costumes, side view arms", ["look_cast"], ["character-artist"]),
    ("Mechanics, banners, effects, roller coaster round 2", ["sets"], ["set-builder", "props-hero", "vfx-artist"]),
    ("Grip logic, side view back arm, acting faces", ["polish"], ["character-artist", "animator", "props-hero"]),
    ("Blender = only the layers it does better", ["blender"], ["3d-designer", "look-finisher"]),
    ("Fireworks crew test fixes", ["sets"], ["vfx-artist", "set-builder", "lighting-director"]),
    ("Feature-film finish", ["grade", "final"], ["lighting-director", "editor-compositor", "set-builder"]),
    ("Signature detail and 16-frame check", ["final"], ["studio-director", "editor-compositor", "character-artist"]),
    ("Rulings on the old contradictions", ["start"], []),
    ("Open, known, not yet proven", ["start"], []),
    ("THREE.JS-FIRST WORKFLOW", ["sets", "polish", "review"], ["set-builder", "lighting-director"]),
    ("STORYBOARD AND CAMERA LANDING", ["film_plan", "board"], ["camera-director", "storyboard-judge"]),
    ("FULL WORKFLOW (2026-11-09)", ["sets", "blender"], ["set-builder", "3d-designer", "look-finisher", "sound-designer"]),
    ("STORY, VOICE, TIMING AND CAMERA UPGRADES", ["story", "script", "voice"], ["writer", "camera-director"]),
    ("How to start a new episode", ["story"], []),
    ("LESSONS FROM WRONG HELMET", ["blender"], ["look-finisher"]),
    ("1. Cloud to PC", ["blender"], ["look-finisher"]), ("2. Kit fixes", ["blender"], ["look-finisher"]),
    ("3. Blender look", ["blender"], ["look-finisher", "3d-designer"]), ("4. GPU queue and waiting", ["blender"], ["look-finisher"]),
    ("5. Working with the user", ["start"], []), ("6. Shared tools from this episode", ["blender"], ["look-finisher"]),
    ("MAIN LOOK (locked", ["look_cast", "grade"], ["lighting-director", "set-builder", "background-painter", "look-finisher", "3d-designer"]),
    ("CINEMATOGRAPHY (the user, 2026-11-09", ["film_plan"], ["camera-director"]),
    ("USER WORKFLOW (2026-11-04)", ["start", "review"], ["studio-director"]),
    ("WHY THE MAIN LOOK IS THIS WAY", ["look_cast"], ["set-builder", "lighting-director", "background-painter"]),
    ("DENSITY", ["sets"], ["set-builder"]),
    ("USER EPISODE RULES", ["start", "story"], ["writer"]),
    ("Study law", ["reference"], ["rick-researcher"]), ("HOW we do it in our stack", ["reference"], ["rick-researcher"]),
    ("invention of our own", ["reference"], ["rick-researcher"]), ("equivalent of.", ["reference"], ["rick-researcher"]),
    ("Readability traps the verifier caught", ["review"], ["storyboard-judge", "props-hero"]),
    ("BLENDER CARD-SHOT CHECKS", ["blender"], ["look-finisher", "3d-designer"]),
]
def book_map(head):
    """the BOOK row of a SKILL_BOOK section: the longest start that matches (exact match for the text before the first heading)"""
    rows = [r for r in BOOK if (head == r[0] if r[0] == "" else head.startswith(r[0]))]
    return max(rows, key=lambda r: len(r[0])) if rows else None
def same_as_owned(head, owned):
    """a SKILL_BOOK section whose heading says it is the same text as USER_RULES sections the slice already holds whole is left out of
    that slice (it stays in its step file), so a helper does not read the same rule twice"""
    m = re.search(r"same (?:text|list) as USER_RULES\.md sections? ([0-9b ,and]+)", head)
    return bool(m) and set(re.findall(r"\d+b?", m.group(1))) <= set(owned)
UNMAPPED = [h for h, _ in BOOK_BLOCKS if book_map(h) is None]
for h in UNMAPPED: print("WARNING: SKILL_BOOK section not in BOOK, put in 00_start until mapped:", h[:90])
os.makedirs(OUT, exist_ok=True); stamp = datetime.date.today().isoformat(); index = []
for dept, (own, words) in DEPT.items():
    body = [f"# USER RULES for the {dept} (GENERATED {stamp} by tools/slice_rules.py from USER_RULES.md and SKILL_BOOK.md; do not edit)",
            "USER_RULES.md is the master and wins. This file holds the rules that touch your job. Read it instead of the whole book. "
            "If a rule you need seems missing, grep USER_RULES.md for the word; do not read it top to bottom.\n"]
    full = [k for k in CORE + own if k in secs]; seen = set()
    for k in full:
        if k not in seen: body.append(secs[k].rstrip() + "\n"); seen.add(k)
    pat = re.compile(words, re.I); extra = []
    for k, sec in secs.items():
        if k in seen: continue
        title, rules = rules_of(sec)
        hit = [r for r in rules if pat.search(r[:140])]        # the subject of a rule is named in its first words; a later mention is not enough
        if hit: extra.append(f"### from {title.lstrip('# ')[:90]}\n" + "\n".join(hit))
    if extra and dept != "lead": body.append("## RULES FROM OTHER SECTIONS THAT NAME YOUR SUBJECT\n" + "\n\n".join(extra) + "\n")
    mine = [t for h, t in BOOK_BLOCKS if dept in (book_map(h) or ("", [], []))[2] and not same_as_owned(h, full)]
    if mine: body.append("## FROM SKILL_BOOK.md: THE HOW-TO SECTIONS OF YOUR DEPARTMENT (moved word for word; USER_RULES above wins where they differ)\n" + "\n\n".join(t.rstrip() for t in mine) + "\n")
    txt = "\n".join(body)
    open(os.path.join(OUT, dept + ".md"), "w", encoding="utf-8", newline="\n").write(txt)
    index.append((dept, len(txt.encode())))
src_n = len(text.encode())
with open(os.path.join(OUT, "INDEX.md"), "w", encoding="utf-8", newline="\n") as f:
    f.write(f"# Rule slices (GENERATED {stamp}). Step files: rules/steps/ (map: rules/steps/MAP.md). Master USER_RULES.md = {src_n:,} bytes, about {src_n // 4:,} tokens.\n\n| department | bytes | about tokens | share of the master |\n|---|---|---|---|\n")
    for d, n in index: f.write(f"| {d} | {n:,} | {n // 4:,} | {100 * n // src_n} % |\n")
for d, n in index: print(f"{d:20s} {n:8,d} bytes  ~{n // 4:6,d} tokens  {100 * n // src_n:3d} %")

# ---- the step files: rules/steps/NN_<step>.md -------------------------------------------------------------------------------
STEPS_DIR = os.path.join(ROOT, "rules", "steps")
STEPS = json.load(open(os.path.join(STEPS_DIR, "STEPS.json"), encoding="utf-8"))["steps"]
SID = {st["id"] for st in STEPS}
# USER_RULES section -> step ids. Sections 3, 4, 5, 6 and 8 are craft books: they reach the crew whole through the department slices
# (set-builder, props-hero, background-painter, 3d-designer, lighting-director own 3; character-artist 4; animator 5; camera-director
# and vfx-artist 6; set-builder, props-hero, 3d-designer, look-finisher 8). Section 8 also goes to the sets and Blender steps.
USER_STEPS = {"head": ["start"], "R1": ["start"], "R2": ["start"], "0": ["start"], "1": ["story", "script", "voice"], "2": ["picture_plan", "film_plan"],
              "3": [], "4": [], "5": [], "6": [], "6b": ["reference"], "7": ["board", "review", "final"], "8": ["sets", "blender"],
              "9": ["film_plan", "polish"], "10": ["board", "polish"], "11": ["start"], "11a": ["start", "board", "look_test", "polish", "sound", "grade", "review", "blender", "final"], "11b": ["start"],
              "11c": ["look_cast", "grade"], "11d": ["picture_plan", "board", "polish"]}
def user_key(head):
    if head == "": return "head"
    m = re.match(r"(RULE NO\. 1|HARD RULE NO\. 2|\d+[a-d]?)\b", head)
    return {"RULE NO. 1": "R1", "HARD RULE NO. 2": "R2"}.get(m.group(1), m.group(1)) if m else None
USER_BLOCKS = blocks(text)
for h, _ in USER_BLOCKS:
    if user_key(h) not in USER_STEPS: print("WARNING: USER_RULES section not in USER_STEPS, put in 00_start until mapped:", h[:90])
for k, v in list(USER_STEPS.items()) + [(r[0][:40], r[1]) for r in BOOK]:
    bad = [x for x in v if x not in SID]
    if bad: raise SystemExit("slice_rules: unknown step id %s for %s (rules/steps/STEPS.json)" % (bad, k))
def steps_of(src, head):
    v = USER_STEPS.get(user_key(head)) if src == "USER_RULES.md" else (book_map(head) or ("", None, []))[1]
    return ["start"] if v is None else v
DEPTS_DONE = {d for d, _ in index}
def agent_line(a):
    if a == "lead": return "- lead (the main session): reads this file; owns film.json and LOOK_BIBLE.md, briefs every helper and checks its work."
    if a == "stretch-builder": return "- stretch-builder (a general helper, one per stretch): brief `agents/STRETCH_BUILDER_BRIEF.txt`, rules `rules/dept/stretch-builder.md`."
    return "- %s: agent `agents/%s.md`, rules `rules/dept/%s.md`." % (a, a, a)
WHAT = {"file": "file `{path}`", "glob": "{what} (`{path}`)", "approval": "APPROVALS.md line `- {key}:` ({what}, in the user's own words)",
        "check_line": "CHECKS.md line `- {key}: PASS ...` ({what}, written by the lead after looking)", "receipt": "{what}",
        "cmd": "{what}", "pace": "voice pace {key} {lo}-{hi} words/s (WARN only)", "plan_rows": "PICTURE_PLAN.md table with a HOOK row",
        "frame_checks": "every `out/frame_checks.json` in the film folder at 0 FAIL (a FAIL only with a WAIVER row in PICTURE_PLAN.md)",
        "film_check": "`{path}` from tools/check_film.py at 0 FAIL", "verdict": "`{path}` with the line `VERDICT: PASS`",
        "loudness": "`{path}` at {lufs} LUFS +-{tol}, true peak under {tp_max} dBTP"}
os.makedirs(STEPS_DIR, exist_ok=True)
for f in os.listdir(STEPS_DIR):
    if re.match(r"(\d\d|B)_.*\.md$", f): os.remove(os.path.join(STEPS_DIR, f))      # old step files of renamed steps
placed = collections.defaultdict(list); step_files = []
for st in STEPS:
    name = "%s_%s.md" % (st["n"], st["id"]); step_files.append(name)
    L = ["# STEP %s: %s (GENERATED %s by tools/slice_rules.py from rules/steps/STEPS.json, USER_RULES.md and SKILL_BOOK.md; do not edit)" % (st["n"], st["title"], stamp), "",
         "**What this step does:** " + st["does"], "", "**Who does it:**"] + [agent_line(a) for a in st["agents"]] + ["",
         "**Gate before you start:** `python tools/gate.py start episodes/<name> %s` must print PASS (it re-checks every earlier step)." % st["n"],
         "**Gate when you are done:** `python tools/gate.py check episodes/<name> %s` must print PASS. It checks:" % st["n"]]
    L += ["- " + WHAT[c["kind"]].format(**{"path": "", "what": "", "key": "", **c}) for c in st["checks"]]
    if st.get("optional"): L += ["", "Optional: this step runs only when APPROVALS.md has the line `- %s: <the user's words>`; otherwise the gates skip it." % st["optional"]]
    L += ["", "## THE RULES OF THIS STEP (moved word for word from the two masters; USER_RULES.md wins where they differ, the newest rule wins inside it)",
          "The craft rules of each helper are in its slice `rules/dept/<agent>.md`; hand each helper its slice, never this file.", ""]
    for src, bl in (("USER_RULES.md", USER_BLOCKS), ("SKILL_BOOK.md", BOOK_BLOCKS)):
        for h, t in bl:
            if st["id"] in steps_of(src, h):
                L += ["> from %s, %s" % (src, ("section " + h[:80]) if h else "the opening lines"), "", t.rstrip(), ""]; placed[(src, h)].append(name)
    open(os.path.join(STEPS_DIR, name), "w", encoding="utf-8", newline="\n").write("\n".join(L))
# MAP.md: where every section of both masters went
with open(os.path.join(STEPS_DIR, "MAP.md"), "w", encoding="utf-8", newline="\n") as f:
    f.write("# Where every section of the two masters went (GENERATED %s by tools/slice_rules.py; do not edit)\n\n" % stamp)
    f.write("Step files hold the process sections; department slices (`rules/dept/`) hold the craft sections. `python tools/check_rule_coverage.py` proves that every paragraph landed.\n\n")
    f.write("| master | section | bytes | step files | department slices |\n|---|---|---|---|---|\n")
    for src, bl in (("USER_RULES.md", USER_BLOCKS), ("SKILL_BOOK.md", BOOK_BLOCKS)):
        for h, t in bl:
            if src == "USER_RULES.md":
                k = user_key(h); own = [d for d, (o, _) in DEPT.items() if d != "lead" and (k in o or k in CORE or (k in ("11a", "11b", "11c", "11d") and "11" in o + CORE))]
            else: own = (book_map(h) or ("", [], []))[2]
            f.write("| %s | %s | %d | %s | %s |\n" % (src, (h or "(opening lines)")[:70].replace("|", "/"), len(t.encode()), ", ".join(placed[(src, h)]) or "-", ", ".join(own) or "-"))
# the copy for cloud sessions (rules/USER_RULES.md) is the master itself, never an older version
open(os.path.join(ROOT, "rules", "USER_RULES.md"), "w", encoding="utf-8", newline="\n").write(text)
for n in step_files: print("step %-26s %8d bytes" % (n, os.path.getsize(os.path.join(STEPS_DIR, n))))
