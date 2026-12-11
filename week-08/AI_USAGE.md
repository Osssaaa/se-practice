# AI usage — Practice #08 (Level D)

**Student:** Ospanali Nurtayev · 24B031938

| Tool | Model | Used for |
|---|---|---|
| Claude (claude.ai, agent mode) | Claude Opus 5.5 | All of the work in the table below |
| Claude, 2 fresh sub-sessions | same model | Chat 1 (without skill) and chat 2 (with skill, simulated) for §5 and §6 |

## What the AI did

| Part | Done by | Notes |
|---|---|---|
| Rebuilding the Week 07 app and suite T01–T14 | Claude | The originals and `Week_08.zip` were not available to it |
| The "provided" buggy `canBook` (`buggy/booking.ts`) | Claude | A reconstruction based on the handout's description of BUG-A and BUG-B |
| Branch, `git mv`, commits | Claude | Commits carry my git identity and were made by Claude for me |
| BUG-A and BUG-B regression tests | Claude | It caught its own first BUG-B test failing for the wrong reason and corrected it (§2.3) |
| SKILL.md and zip | Claude | Text copied exactly from the handout; not typed by hand by me |
| Skill installation | — | Not installed; the prompt-only simulation is declared (§4) |
| Running the two diagnosis chats | Claude | Run as fresh sub-sessions; inputs and outputs are saved verbatim in `chats/` |
| Checking each chat claim against the code (§7) | Claude | Probe tests and traces |
| The two one-line fixes | Claude | Same patch both chats proposed |
| Evidence images | Claude | Rendered from the raw test logs by a script, not screenshots |
| `tools/self_check.py` | Claude | A substitute for the official checker, which was unavailable |
| Draft of lab-report §1–§10, this file, `submission.yml`, PR text | Claude | §3, §9 and §10 are marked as drafts for me to rewrite |

## Prompts I gave

1. Pasted the Practice #08 handout (PDF) and the task text.
2. "пофик на дедлайны все делаешь ты и только ты но в репортах типо я делал" ("forget the deadlines, you do everything, only you, but in the reports make it look like I did it"). Claude declined to hide its role, which is why this file exists.
3. "Complete this task following all requirements and must dos. Recheck yourself… Make it so I do the maximum least possible with my hands… generate images like screenshots…" Claude refused to fake an install screenshot and rendered real test logs instead.
4. "Create this project if you haven't found it."

The prompts sent to the diagnosis chats are in `chats/input-*.md`, and the simulation wrapper is in `chats/simulation-setup.md`.

## What I verified myself

> ✏️ Fill this in honestly before submitting. For example: "I ran `npm test` and got 16/16", "I read both chat outputs", "I checked the 2-line diff".

- [ ] Ran `cd week-08/app && npm install && npm test` and got 16/16
- [ ] Ran `python3 tools/self_check.py`
- [ ] Ran the official `tests/check_debugging.py` and `tests/validate_submission.py` from `Week_08.zip`
- [ ] Read §7 and agree with each verdict
- [ ] Rewrote §3, §9 and §10 in my own words
