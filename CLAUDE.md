# This folder is the clip studio skill

Before any work on a film or on the skill:
1. Read `SKILL.md` to the end. It is short: the step list, who does each step, and the gate of each step.
2. For a film, write the read receipt (`templates/READ_RECEIPT_template.md` into `episodes/<name>/READ_RECEIPT.md`), run `python tools/gate.py receipt episodes/<name>` until it prints PASS, and show the receipt to the user before step 01.
3. Run every step in order, each with the agent(s) SKILL.md names (in `agents/`; each reads only its own `rules/dept/<agent>.md`). Never do an agent's step yourself, never skip or merge a step.
4. Before a step: `python tools/gate.py start episodes/<name> NN`. After it: `python tools/gate.py check episodes/<name> NN`. A FAIL means stop and finish what it names; never work around a gate.
5. `USER_RULES.md` wins over everything. A new rule from the user goes there first, then `python tools/slice_rules.py` and `python tools/check_rule_coverage.py`.
