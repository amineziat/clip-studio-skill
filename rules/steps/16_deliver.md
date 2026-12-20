# STEP 16: Delivery and clean-up (GENERATED 2026-12-20 by tools/slice_rules.py from rules/steps/STEPS.json, USER_RULES.md and SKILL_BOOK.md; do not edit)

**What this step does:** YOUTUBE.md, the token report (python tools/token_report.py) written into HANDOFF.md, frame folders and old versions deleted, the kept final decoded once.

**Who does it:**
- lead (the main session): reads this file; owns film.json and LOOK_BIBLE.md, briefs every helper and checks its work.

**Gate before you start:** `python tools/gate.py start episodes/<name> 16` must print PASS (it re-checks every earlier step).
**Gate when you are done:** `python tools/gate.py check episodes/<name> 16` must print PASS. It checks:
- file `YOUTUBE.md`
- file `HANDOFF.md`
- CHECKS.md line `- cleanup: PASS ...` (the clean-up and the decode of the kept final, written by the lead after looking)

## THE RULES OF THIS STEP (moved word for word from the two masters; USER_RULES.md wins where they differ, the newest rule wins inside it)
The craft rules of each helper are in its slice `rules/dept/<agent>.md`; hand each helper its slice, never this file.
