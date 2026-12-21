"""The step gates: no step starts until every step before it has passed its check (SKILL.md "How every step runs").
    python tools/gate.py receipt  episodes/<name>        # READ_RECEIPT.md lists every step with its agents and every USER_RULES section
    python tools/gate.py start    episodes/<name> NN     # before step NN: re-checks every earlier step; FAIL = do not start NN
    python tools/gate.py check    episodes/<name> NN     # after step NN: checks its outputs
    python tools/gate.py ready    episodes/<name>        # before sharing the complete preview, excluding only its user approval
    python tools/gate.py status   episodes/<name>        # every step, and the first one that does not pass
    python tools/gate.py selftest                        # rules/steps/STEPS.json, SKILL.md's table, the agents and the step files agree
The step list and each step's checks are in rules/steps/STEPS.json. A check changes no file of the film, except that film_plan.py check
rewrites the baked plan in out/plan/ as it always does. Exit code 1 on any FAIL.
The heavy checks are not re-run here: the gate reads the reports the tools already wrote (frame checks, check_film, the voice gates)
and re-runs only the quick ones (film_plan.py check, the mix loudness)."""
import os, re, sys, json, glob, subprocess, hashlib
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
STEPS = json.load(open(os.path.join(ROOT, "rules", "steps", "STEPS.json"), encoding="utf-8"))["steps"]
BY_N = {s["n"]: s for s in STEPS}
def order():
    """the steps in working order: the numbered ones, and an optional step right after the step it names in "after" """
    main = [s for s in STEPS if "after" not in s]; out = []
    for s in main:
        out.append(s); out += [o for o in STEPS if o.get("after") == s["n"]]
    return out
def rd(p): return open(p, encoding="utf-8", errors="replace").read()
def lines_of(ep, name):
    p = os.path.join(ep, name)
    return [l.rstrip() for l in rd(p).splitlines()] if os.path.exists(p) else []
def keyed(ep, name, key, need_pass=False):
    """a line '- key: <text>' in APPROVALS.md or CHECKS.md (CHECKS lines must say PASS after the colon)"""
    for l in lines_of(ep, name):
        m = re.match(r"\s*[-*]\s*`?%s`?\s*:\s*(.*)$" % re.escape(key), l)
        if m and m.group(1).strip() and "<" not in m.group(1):
            if not need_pass or re.match(r"PASS\b", m.group(1).strip()): return True
    return False
def user_rule_keys():
    keys = []
    for l in rd(os.path.join(ROOT, "USER_RULES.md")).splitlines():
        m = re.match(r"#{2,3} (RULE NO\. 1|HARD RULE NO\. 2|\d+[a-d]?)\b", l)
        if m: keys.append({"RULE NO. 1": "R1", "HARD RULE NO. 2": "R2"}.get(m.group(1), m.group(1)))
    return keys
def opted(ep, s): return not s.get("optional") or keyed(ep, "APPROVALS.md", s["optional"])

def receipt(ep):
    p = os.path.join(ep, "READ_RECEIPT.md")
    if not os.path.exists(p): return [("FAIL", "no READ_RECEIPT.md: copy templates/READ_RECEIPT_template.md to %s and fill it in" % p)]
    t = rd(p); R = []
    if re.search(r"<[^>\n]{1,60}>", t): R.append(("FAIL", "READ_RECEIPT.md still has a <placeholder>: %s" % re.search(r"<[^>\n]{1,60}>", t).group(0)))
    if not re.search(r"(?m)^Date:\s*\d{4}-\d\d-\d\d", t): R.append(("FAIL", "READ_RECEIPT.md has no 'Date: YYYY-MM-DD' line"))
    for s in STEPS:
        m = re.search(r"(?m)^[-*]\s*%s\b(.*)$" % re.escape(s["n"]), t)
        if not m: R.append(("FAIL", "READ_RECEIPT.md has no line '- %s %s: <who>'" % (s["n"], s["title"]))); continue
        miss = [a for a in s["agents"] if a not in m.group(1)]
        if miss: R.append(("FAIL", "READ_RECEIPT.md step %s does not name %s (SKILL.md table)" % (s["n"], ", ".join(miss))))
    for k in user_rule_keys():
        m = re.search(r"(?m)^[-*]\s*USER_RULES %s\s*:\s*(\S.{14,})$" % re.escape(k), t)
        if not m: R.append(("FAIL", "READ_RECEIPT.md has no line '- USER_RULES %s: <what it says, in a sentence>'" % k))
    return R or [("PASS", "READ_RECEIPT.md lists all %d steps with their agents and all %d USER_RULES sections" % (len(STEPS), len(user_rule_keys())))]

def one(ep, c):
    k = c["kind"]; P = lambda q: os.path.join(ep, q)
    if k == "receipt": return receipt(ep)
    if k == "file":
        ok = os.path.isfile(P(c["path"])) and os.path.getsize(P(c["path"])) > 0
        return [("PASS" if ok else "FAIL", ("%s" if ok else "missing or empty: %s") % c["path"])]
    if k == "glob":
        n = len(glob.glob(P(c["path"]), recursive=True))
        return [("PASS" if n else "FAIL", "%s: %d found (%s)" % (c.get("what", c["path"]), n, c["path"]))]
    if k == "approval":
        ok = keyed(ep, "APPROVALS.md", c["key"])
        return [("PASS" if ok else "FAIL", ("APPROVALS.md %s" if ok else "no APPROVALS.md line '- %s: <the user's words> (date)': %s") % ((c["key"],) if ok else (c["key"], c["what"])))]
    if k == "check_line":
        ok = keyed(ep, "CHECKS.md", c["key"], need_pass=True)
        return [("PASS" if ok else "FAIL", ("CHECKS.md %s" if ok else "no CHECKS.md line '- %s: PASS <what you saw>': %s") % ((c["key"],) if ok else (c["key"], c["what"])))]
    if k == "cmd":
        cmd = [sys.executable if a == "python" else a.format(root=ROOT, ep=ep) for a in c["run"]]
        if not all(os.path.exists(a) for a in cmd[1:] if a.endswith((".py", ".json", ".mjs"))): return [("FAIL", "%s: an input is missing (%s)" % (c["what"], " ".join(cmd[1:])))]
        r = subprocess.run(cmd, capture_output=True, text=True, cwd=ROOT, timeout=900)
        tail = (r.stdout + r.stderr).strip().splitlines()[-1:] or [""]
        R = [("PASS" if r.returncode == 0 else "FAIL", "%s (exit %d: %s)" % (c["what"], r.returncode, tail[0][:160]))]
        w = re.search(r"(\d+) WARN", tail[0])
        if r.returncode == 0 and "max_warn" in c and w and int(w.group(1)) > c["max_warn"]:
            note = os.path.exists(P("CAMERA_NOTE.md"))
            R.append(("WARN" if note else "FAIL", "%s WARN, more than %d: %s" % (w.group(1), c["max_warn"], "each must have the scene's reason in CAMERA_NOTE.md" if note else "fix them, or write the scene's reason for each in CAMERA_NOTE.md")))
        return R
    if k == "pace":
        if not os.path.exists(P(c["path"])): return []                           # the file check of the same step names it
        v = json.load(open(P(c["path"]), encoding="utf-8")).get(c["key"])
        ok = v is not None and c["lo"] <= v <= c["hi"]
        return [("PASS" if ok else c.get("level", "FAIL"), "voice %s = %s (band %s-%s)" % (c["key"], v, c["lo"], c["hi"]))]
    if k == "plan_rows":
        if not os.path.exists(P(c["path"])): return [("FAIL", "missing: " + c["path"])]
        rows = [l for l in rd(P(c["path"])).splitlines() if l.startswith("|") and not re.match(r"\|\s*-{3}", l)]
        data = rows[1:] if rows else []
        R = [("PASS" if len(data) >= 3 else "FAIL", "%s: %d table rows (one per thing the voice names; format templates/PICTURE_PLAN.md)" % (c["path"], len(data)))]
        R.append(("PASS" if any("HOOK" in r for r in data) else "FAIL", "%s: a HOOK row (frame 0) %s" % (c["path"], "is there" if any("HOOK" in r for r in data) else "is missing")))
        return R
    if k == "frame_checks":
        fs = [f for f in glob.glob(P("**/out/frame_checks.json"), recursive=True)]
        if not fs: return [("FAIL", "no out/frame_checks.json in the film folder: run node tools/frame_checks/check.mjs <film.json> on every stretch")]
        waiver = os.path.exists(P("PICTURE_PLAN.md")) and "WAIVER" in rd(P("PICTURE_PLAN.md")); R = []
        for f in sorted(fs):
            n = json.load(open(f, encoding="utf-8")).get("summary", {}).get("fail")
            rel = os.path.relpath(f, ep)
            if n == 0: R.append(("PASS", "%s: 0 FAIL" % rel))
            elif n and waiver: R.append(("WARN", "%s: %d FAIL; each must be a WAIVER row in PICTURE_PLAN.md and named in the report" % (rel, n)))
            else: R.append(("FAIL", "%s: %s FAIL and no WAIVER row in PICTURE_PLAN.md" % (rel, n)))
        return R
    if k == "film_check":
        if not os.path.exists(P(c["path"])): return [("FAIL", "missing %s: run python tools/check_film.py <video> --film %s --out %s" % (c["path"], P("film.json"), os.path.dirname(P(c["path"]))))]
        report = json.load(open(P(c["path"]), encoding="utf-8"))
        movie = P("preview.mp4" if "check_preview" in c["path"] else "final.mp4")
        if not os.path.isfile(movie) or report.get("video_sha256") != hashlib.sha256(open(movie, "rb").read()).hexdigest():
            return [("FAIL", "missing video or stale report: run check_film.py on the current export")]
        g = report.get("gates", [])
        n = sum(1 for x in g if x.get("status") == "FAIL")
        return [("PASS" if n == 0 and g else "FAIL", "%s: %d FAIL of %d gates" % (c["path"], n, len(g)))]
    if k == "verdict":
        if not os.path.exists(P(c["path"])): return [("FAIL", "missing %s (the studio-director's proof page)" % c["path"])]
        t = rd(P(c["path"])); ok = re.search(r"(?m)^\W*VERDICT:\s*PASS\b", t) and not re.search(r"(?m)^\W*VERDICT:\s*BACK\b", t)
        return [("PASS" if ok else "FAIL", "%s: %s" % (c["path"], "VERDICT: PASS" if ok else "no 'VERDICT: PASS' line"))]
    if k == "loudness":
        if not os.path.exists(P(c["path"])): return [("FAIL", "missing: " + c["path"])]
        sys.path.insert(0, HERE); import audio_level as A
        try: li, tp = A.measure_file(P(c["path"]))
        except Exception as e: return [("FAIL", "%s: could not measure (%s)" % (c["path"], e))]
        ok = abs(li - c["lufs"]) <= c["tol"] and tp <= c["tp_max"]
        return [("PASS" if ok else "FAIL", "%s: %.1f LUFS, true peak %.1f dBTP (target %s LUFS, peak at most %s)" % (c["path"], li, tp, c["lufs"], c["tp_max"]))]
    return [("FAIL", "unknown check kind %s in STEPS.json" % k)]

def check(ep, s):
    if not opted(ep, s): return [("SKIP", "optional, not asked for (no APPROVALS.md line '- %s:')" % s["optional"])]
    R = []
    for c in s["checks"]: R += one(ep, c)
    return R
def show(s, R):
    worst = "FAIL" if any(r[0] == "FAIL" for r in R) else ("SKIP" if all(r[0] == "SKIP" for r in R) else "PASS")
    print("[%s] step %s %s" % (worst, s["n"], s["title"]))
    for st, msg in R: print("      %-4s %s" % (st, msg))
    return worst
def episode(a):
    for p in (a, os.path.join(ROOT, a)):
        if os.path.isdir(p): return os.path.abspath(p)
    sys.exit("no film folder %s (make episodes/<name>/ first; SKILL.md, read receipt)" % a)
def step(n):
    if n not in BY_N: sys.exit("no step %s; steps: %s" % (n, " ".join(s["n"] for s in order())))
    return BY_N[n]

def selftest():
    bad = []; ids = [s["id"] for s in STEPS]; ns = [s["n"] for s in STEPS]
    if len(set(ids)) != len(ids) or len(set(ns)) != len(ns): bad.append("STEPS.json: a step number or id is used twice")
    rows = {}
    for l in rd(os.path.join(ROOT, "SKILL.md")).splitlines():
        m = re.match(r"\|\s*(\d\d|B)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|", l)
        if m: rows[m.group(1)] = (m.group(2), [a.strip() for a in m.group(3).split(",")])
    for s in STEPS:
        if s["n"] not in rows: bad.append("SKILL.md table has no row for step %s" % s["n"]); continue
        t, ag = rows[s["n"]]
        if not t.startswith(s["title"].split(" (")[0][:40]) and not s["title"].startswith(t[:40]): bad.append("step %s title differs: SKILL.md '%s' vs STEPS.json '%s'" % (s["n"], t, s["title"]))
        if ag != s["agents"]: bad.append("step %s agents differ: SKILL.md %s vs STEPS.json %s" % (s["n"], ag, s["agents"]))
        for a in s["agents"]:
            if a == "lead": continue
            if a == "stretch-builder":
                if not os.path.exists(os.path.join(ROOT, "agents", "STRETCH_BUILDER_BRIEF.txt")): bad.append("agents/STRETCH_BUILDER_BRIEF.txt missing")
            elif not os.path.exists(os.path.join(ROOT, "agents", a + ".md")): bad.append("step %s names agent %s but agents/%s.md is missing" % (s["n"], a, a))
            if not os.path.exists(os.path.join(ROOT, "rules", "dept", a + ".md")): bad.append("rules/dept/%s.md missing (run python tools/slice_rules.py)" % a)
        if not os.path.exists(os.path.join(ROOT, "rules", "steps", "%s_%s.md" % (s["n"], s["id"]))): bad.append("rules/steps/%s_%s.md missing (run python tools/slice_rules.py)" % (s["n"], s["id"]))
        for c in s["checks"]:
            for a in c.get("run", []):
                a = a.format(root=ROOT, ep="EP")
                if a.startswith(ROOT) and not os.path.exists(a): bad.append("step %s runs %s, which does not exist" % (s["n"], a))
    extra = set(rows) - set(ns)
    if extra: bad.append("SKILL.md table has rows for steps not in STEPS.json: %s" % sorted(extra))
    tpl = rd(os.path.join(ROOT, "templates", "READ_RECEIPT_template.md"))
    for s in STEPS:
        if not re.search(r"(?m)^[-*]\s*%s\b" % re.escape(s["n"]), tpl): bad.append("templates/READ_RECEIPT_template.md has no line for step %s" % s["n"])
    for k in user_rule_keys():
        if not re.search(r"(?m)^[-*]\s*USER_RULES %s\s*:" % re.escape(k), tpl): bad.append("templates/READ_RECEIPT_template.md has no line for USER_RULES %s" % k)
    for b in bad: print("FAIL", b)
    print("RESULT: %s (%d steps)" % ("PASS" if not bad else "FAIL", len(STEPS)))
    return 1 if bad else 0

if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or a[0] not in ("receipt", "start", "check", "status", "ready", "selftest"): sys.exit(__doc__)
    if a[0] == "selftest": sys.exit(selftest())
    if len(a) < 2: sys.exit(__doc__)
    ep = episode(a[1])
    if a[0] == "receipt":
        w = show({"n": "00", "title": "read receipt"}, receipt(ep)); sys.exit(1 if w == "FAIL" else 0)
    if a[0] == "check":
        if len(a) < 3: sys.exit(__doc__)
        w = show(step(a[2]), check(ep, step(a[2]))); print("RESULT: %s" % ("FAIL, step %s is not done" % a[2] if w == "FAIL" else "PASS")); sys.exit(1 if w == "FAIL" else 0)
    if a[0] == "start":
        if len(a) < 3: sys.exit(__doc__)
        s0 = step(a[2]); seq = order(); before = seq[:seq.index(s0)]; first = None
        for s in before:
            if show(s, check(ep, s)) == "FAIL" and first is None: first = s
        if first: print("RESULT: FAIL, do not start step %s: step %s (%s) is not done. Finish it first." % (a[2], first["n"], first["title"])); sys.exit(1)
        print("RESULT: PASS, step %s may start. Read rules/steps/%s_%s.md." % (a[2], s0["n"], s0["id"])); sys.exit(0)
    if a[0] == "ready":
        failed = False
        for s in order():
            if s["n"] == "14":
                s = dict(s, checks=[c for c in s["checks"]
                                    if not (c["kind"] == "approval" and c["key"] == "preview")])
            if show(s, check(ep, s)) == "FAIL":
                failed = True
            if s["n"] == "14":
                break
        print("RESULT: FAIL, hold preview" if failed else "RESULT: PASS, share only the complete preview")
        sys.exit(int(failed))
    if a[0] == "status":
        first = None
        for s in order():
            if show(s, check(ep, s)) == "FAIL" and first is None: first = s
        print("NEXT: step %s %s (rules/steps/%s_%s.md)" % (first["n"], first["title"], first["n"], first["id"]) if first else "NEXT: every step passes")
        sys.exit(0)
