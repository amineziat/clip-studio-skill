"""Proves that no rule was lost when the two rule books were cut into the files the crew reads.
    python tools/check_rule_coverage.py                                  # the masters against rules/steps/ + rules/dept/
    python tools/check_rule_coverage.py --against old/SKILL.md old/USER_RULES.md   # also older copies (e.g. from git) of the books
Every non-empty line of USER_RULES.md and SKILL_BOOK.md (and of each --against file) must appear, word for word, in a generated step
file (rules/steps/NN_*.md) or a department slice (rules/dept/*.md; lead.md and INDEX.md do not count: lead.md is the whole book).
A line of an --against file may say SKILL.md where the book now says SKILL_BOOK.md (the 2026-12-18 move); that is the only difference
allowed. Lines of an old SKILL.md's front matter may be in the new SKILL.md. Exit code 1 and the missing lines when anything is lost.
Run it after every python tools/slice_rules.py."""
import os, sys, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rd(p): return open(p, encoding="utf-8").read().replace("\r\n", "\n")
norm = lambda s: s.replace("SKILL_BOOK.md", "SKILL.md").rstrip()
gen = [p for p in sorted(glob.glob(os.path.join(ROOT, "rules", "steps", "*_*.md")) + glob.glob(os.path.join(ROOT, "rules", "dept", "*.md")))
       if os.path.basename(p) not in ("lead.md", "INDEX.md", "MAP.md")]
if not gen: sys.exit("no generated files: run python tools/slice_rules.py first")
hay = "\n".join(norm(rd(p)) for p in gen)
skill = norm(rd(os.path.join(ROOT, "SKILL.md")))
args = sys.argv[1:]; against = args[args.index("--against") + 1:] if "--against" in args else []
sources = [os.path.join(ROOT, "USER_RULES.md"), os.path.join(ROOT, "SKILL_BOOK.md")] + against
bad = 0
for src in sources:
    lines = [l for l in rd(src).split("\n") if l.strip()]
    front = rd(src).startswith("---\n")
    fm = set(rd(src).split("\n---\n", 1)[0].split("\n") + ["---"]) if front else set()
    miss = [l for l in lines if norm(l) not in hay and not (l in fm and norm(l) in skill)]
    bad += len(miss)
    print("%-60s %5d lines, %5d found, %d missing" % (os.path.relpath(src, ROOT) if src.startswith(ROOT) else src, len(lines), len(lines) - len(miss), len(miss)))
    for l in miss[:40]: print("   MISSING: " + l[:160])
print("checked against %d generated files" % len(gen))
print("RESULT: %s" % ("PASS, every line of the rule books is in a step file or a department slice" if not bad else "FAIL, %d lines are missing" % bad))
sys.exit(1 if bad else 0)
