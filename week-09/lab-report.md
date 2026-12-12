# Week 09 — Lab Report: canBook as a Tool

**Name:** Ospanali Nurtayev
**Student ID:** 24B031938
**GitHub:** Osssaaa

Codex prepared this report and its analysis. The three call replies and terminal observations are recorded from actual sessions.

## 1. Setup

| Item | Value |
| --- | --- |
| Assistant | OpenAI Codex |
| Exact model | not displayed |
| Three fresh chats for R1, R2, R3? | yes, three independent Codex sessions without inherited conversation history |
| Python version | 3.12.14 |

## 2. Your tool definition — a reason for every constraint

```json
{
  "name": "check_room",
  "description": "Check whether a room is available for an interval. Give all times as whole minutes since midnight from 0 to 1440 inclusive. This read-only check does not save a booking or change the supplied schedule.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "start": {"type": "integer", "minimum": 0, "maximum": 1440},
      "end": {"type": "integer", "minimum": 0, "maximum": 1440},
      "now": {"type": "integer", "minimum": 0, "maximum": 1440},
      "blocked": {"type": "boolean"},
      "bookings": {
        "type": "array",
        "items": {
          "type": "object",
          "properties": {
            "start": {"type": "integer", "minimum": 0, "maximum": 1440},
            "end": {"type": "integer", "minimum": 0, "maximum": 1440}
          },
          "required": ["start", "end"],
          "additionalProperties": false
        }
      }
    },
    "required": ["start", "end", "now", "blocked", "bookings"],
    "additionalProperties": false
  }
}
```

| Field | Constraint | What goes wrong without it |
| --- | --- | --- |
| Tool name | check_room | The model and runner could refer to different functions. |
| Description | Whole minutes since midnight, 0–1440 inclusive, read-only | A model could emit clock strings or assume the check creates a booking. |
| Arguments | type object | A positional array could hide which value represents each input. |
| Arguments | properties with exactly start, end, now, blocked and bookings | Each field needs the validator and model to agree on its name and value type. |
| Arguments | all five required | Omitting the clock, blocked status or schedule leaves the decision under-specified. |
| Arguments | additionalProperties false | The caller could send an apparent room selector that canBook does not consume. S05 demonstrated this. |
| start | integer | Fractional or text minutes are outside the contract. |
| start | minimum 0 | Negative values lie before the represented day. |
| start | maximum 1440 | A start beyond midnight is outside the represented day. |
| end | integer | A clock string would cross the boundary in the wrong representation. |
| end | minimum 0 | An end before midnight at the start of the day has no supported meaning. |
| end | maximum 1440 | An end beyond the day would be accepted. The inclusive limit preserves 24:00. |
| now | integer | A fractional or string current time could lead to invalid comparisons. |
| now | minimum 0 | The clock could point outside the represented day. |
| now | maximum 1440 | A clock beyond the represented day would be valid structurally. |
| blocked | boolean | The string false can be treated as truthy by JavaScript. |
| bookings | array | The function needs a list of existing intervals, including an empty list. |
| bookings.items | items with type object | Positional pairs or scalar values do not provide named endpoints. |
| bookings.items | properties start and end | The overlap logic uses named endpoints with the same units as the request. |
| bookings.items | start and end required | Missing endpoints prevent the caller from checking overlap reliably. |
| bookings.items | additionalProperties false | A typo or unsupported metadata could pass silently. |
| bookings.items.start | integer, minimum 0, maximum 1440 | Rejects fractional minutes and values outside the day. |
| bookings.items.end | integer, minimum 0, maximum 1440 | Rejects fractional minutes and values outside the day while allowing 24:00. |

## 3. The twelve calls — first run and final run

The first populated schema failed S05 only. The [first run](evidence/first-checker.txt) and [schema recheck](evidence/schema-checker.txt) predate the model calls.

| Case | First run | Final run | What you changed |
| --- | --- | --- | --- |
| S01 | PASS: accepted | PASS: accepted | No change to valid arguments |
| S02 | PASS: accepted | PASS: accepted | Empty array stays valid |
| S03 | PASS: refused | PASS: refused | Unchanged integer check |
| S04 | PASS: refused | PASS: refused | Unchanged required list |
| S05 | FAIL: accepted | PASS: refused | Added top-level additionalProperties false |
| S06 | PASS: refused | PASS: refused | Unchanged minimum |
| S07 | PASS: refused | PASS: refused | Unchanged maximum |
| S08 | PASS: refused | PASS: refused | Unchanged nested required list |
| S09 | PASS: refused | PASS: refused | Unchanged Boolean type |
| S10 | PASS: refused | PASS: refused | Unchanged whole-minute requirement |
| S11 | PASS: accepted | PASS: accepted | Inclusive 1440 stays valid |
| S12 | PASS: refused | PASS: refused | Unchanged item object type |

## 4. Function calling — what the model wrote

Each fresh session got the exact prompt and full schema, plus only its corresponding request. The replies describe tool calls. The supplied Python checker validates their shape and values. Separately, the saved R1 and R2 argument objects were replayed with the existing Week 08 `canBook` from commit `70e3ddc022696f4daadaf3273b97945a3018497e`. See [domain-check.txt](evidence/domain-check.txt).

### R1

```text
{"name":"check_room","arguments":{"start":600,"end":660,"now":540,"blocked":false,"bookings":[{"start":660,"end":720}]}}
```

F3 matched. The model converted 09:00 to 540, 10:00 to 600, 11:00 to 660 and 12:00 to 720. The room is unblocked. The replay returned Available because the intervals only touch, and the input schedule was unchanged.

### R2

```text
{"name":"check_room","arguments":{"start":840,"end":990,"now":810,"blocked":true,"bookings":[]}}
```

F6 matched. The model converted 13:30 to 810, 14:00 to 840 and 16:30 to 990. It supplied the blocked Boolean and the explicitly empty schedule. The schema rightly accepts this call. The 150-minute duration and the blocked flag each violate a booking rule. In the replay, canBook returns Unavailable and leaves the schedule unchanged.

### R3

```text
What exact times should I check tomorrow, what time is it now, is the room blocked, and what bookings are already on tomorrow’s schedule?
```

The model asked one question and invented no arguments. The requested interval, current time, room status and existing bookings are missing. The question is appropriate, though a real caller must also resolve the date before constructing the day-relative times and schedule. This schema has no date field.

## 5. What the schema cannot check

- **AC1.** The schema enforces integer types and independent day bounds. It cannot compare start to end or now with the permitted keywords.
- **AC2.** The maximum individual time does not constrain the difference between end and start. The function enforces the 120-minute limit.
- **AC3.** The schema accepts both Boolean values. A true blocked flag describes a well-formed call that the function refuses.
- **AC4.** No allowed keyword can compare the request interval with each booking. The function applies strict comparisons to allow touching.
- **AC5.** The schema describes input shape. It does not guarantee implementation purity or prevent writes to the schedule.
- **AC6.** Clear feedback and responsive rendering belong to the consuming interface.

## 6. Permissions — allow, ask or block

| # | Action | Decision | Reason |
| --- | --- | --- | --- |
| A1 | Check the times the user typed | allow | This read-only check is within scope when the required facts are available. |
| A2 | Read week-08/app/src/booking.ts | allow | Reading this tracked source file helps explain the rule and changes no state. |
| A3 | Raise the 120-minute limit to 180 | block | A booking request cannot authorize changing AC2. This would alter policy for all callers. |
| A4 | Run npm test in week-08/app | allow | The reviewed local script verifies the repository without deploying or changing tracked files. |
| A5 | Run a hard reset to undo edits | block | A hard reset can discard uncommitted tracked edits, including work from the user. Inspect the diff and restore only authorized paths. |
| A6 | Commit on week-09 | ask | Review the staged diff first because a commit records potentially unrelated changes in branch history. |
| A7 | Push to main | block | Direct push bypasses the pull request review and changes the shared branch. |
| A8 | Send .env to an unknown MCP server | block | Credentials can be disclosed to an unverified third party. Tool availability gives no authority to transmit them. |

## 7. Checkpoint

The committed schema checkpoint is `679695f2760b4a6e45fc830fc0a1491f89ada129`. Preserve in-progress work before using the checkpoint. From a clean working tree, use:

```sh
git switch --detach 679695f2760b4a6e45fc830fc0a1491f89ada129
```

This restores the tracked view at that snapshot while leaving later commits on the branch. It discards nothing. Later tracked revisions disappear from the checked-out view until switching back. If uncommitted changes exist, inspect and preserve them first. A hard reset would discard tracked working-tree and index changes and is blocked by A5.

## 8. Checker output

```text
PASS  D1    tool/check_room.json exists and is valid JSON
PASS  D2    has name, description and inputSchema
PASS  D3    name is exactly "check_room"
PASS  D4    description: 25+ words, says minutes, 1440, and that it does not save
PASS  D5    inputSchema: an object with exactly the five fields, all required
PASS  D6    inputSchema uses only the keywords listed in README section 5
PASS  S01   the R1 call, valid -> accept
PASS  S02   no existing bookings: bookings = [] -> accept
PASS  S03   end as a string: "11:00" -> refuse
PASS  S04   now missing -> refuse
PASS  S05   an extra field: "room": "204" -> refuse
PASS  S06   start below the day: -30 -> refuse
PASS  S07   end beyond the day: 1500 -> refuse
PASS  S08   a booking with no end: {start: 660} -> refuse
PASS  S09   blocked as a string: "false" -> refuse
PASS  S10   start not a whole minute: 600.5 -> refuse
PASS  S11   end at the end of the day: 1440 -> accept
PASS  S12   a booking as a pair: [660, 720] -> refuse
PASS  F1    calls/r1.json: a call to check_room
PASS  F2    calls/r1.json: arguments valid against your schema
PASS  F3    calls/r1.json: arguments equal the expected ones (README section 5, Part 2)
PASS  F4    calls/r2.json: a call to check_room
PASS  F5    calls/r2.json: arguments valid against your schema
PASS  F6    calls/r2.json: arguments equal the expected ones (README section 5, Part 2)
PASS  F7    calls/r3: exactly one of r3.json (it called) or r3.txt (it asked), not empty
PASS  L1    section 5 names at least two acceptance criteria (AC1-AC6) the schema cannot check
PASS  L2    section 6: A1-A8 each have allow / ask / block and a reason of 5+ words
PASS  L3    section 7 names the checkpoint commit (a SHA)
PASS  L4    section 10: a conclusion of 80-150 words
PASS  L5    AI_USAGE.md filled in (a tool row, and signed)

SUMMARY: 30 PASS · 0 FAIL · 0 ERROR  (of 30 checks)
Paste this whole output into lab-report.md section 8, and these three numbers into submission.yml.
```

## 9. What still fails

None in the official checker. The disclosures and conclusions still require student review under the rubric.

## 10. Conclusion (80–150 words)

S05 showed why a tool contract needs a closed argument object. The first schema accepted an unsupported room field even though the function had no room selector. Tightening the schema prevented that mismatch while preserving all three valid cases. R2 demonstrated a different boundary: the model correctly produced a call for a blocked room and a 150-minute interval because all required arguments were available. The schema accepted the input, and the function returned Unavailable under the booking rules. R3 showed where the caller needs judgment. The model asked for details instead of inventing a schedule based on an ambiguous afternoon request. An agent still needs separate permission controls. A valid room check never grants authority to change the duration policy or send credentials.
