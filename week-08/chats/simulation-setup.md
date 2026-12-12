# Prompt-only simulation

Two fresh Codex review agents started without conversation history. The plain
agent received the question and the diagnostic excerpt. The other received the
same excerpt with the deck's skill question, preceded by the wrapper below.
The platform did not install or invoke a skill.

Prompt-only simulation setup, not part of the user input: follow the bug-detector skill procedure. 1. Read acceptance criteria, code, and observed failure. 2. Reproduce with the smallest deterministic input. 3. Identify the likely root cause and relevant lines. 4. Separate confirmed defects from hypotheses. 5. Suggest a minimal fix, but do not edit code yet. 6. Propose a regression test and expected result. 7. Output: defect | evidence | root cause | fix | test.
