# SIS #04 — Report: Evolving the Smart Campus Room Availability Checker

<!-- The ONLY file you write prose in. Keep every numbered heading (## 1. … ## 10.), every
     ### sub-heading and every **Label:** word — the checker finds your answers by them.
     Replace every "(write here)" and "(paste here)". Delete these <!-- --> comments if you like. -->

## 1. Setup and starting point

| Item | Value |
| --- | --- |
| Assistant (tool) | OpenAI Codex |
| Assistant model | not displayed |
| Starting point | starter |
| Baseline commit | 2996159 |
| Language (ts or js) | ts |
| Vitest version | 3.2.7 |
| Where I ran the tests | Codex Cloud Linux terminal |

### 1.1 Baseline run

```text

 RUN  v3.2.7 /workspace/se-practice/sis-04/app

No test files found, exiting with code 1

include: **/*.{test,spec}.?(c|m)[jt]s?(x)
exclude:  **/node_modules/**, **/dist/**, **/cypress/**, **/.{idea,git,cache,output,temp}/**, **/{karma,rollup,webpack,vite,vitest,jest,ava,babel,nyc,cypress,tsup,build,eslint,prettier}.config.*

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

## 2. Context for the assistant

### 2.1 Repository map

```text
app/src/App.tsx — fixture rooms, time form, decision rules and result rendering
app/src/main.tsx — React entry point
app/src/index.css — form, layout and feedback styles
app/package.json — React and Vite toolchain, test and build commands
```

### 2.2 The context message as sent

```text
SIS 04 planning review. Read only and do not edit. Context: app/src/App.tsx starter owns two room records, literal blocked override, saved result, time inputs, rendering and inline interval checks. package.json has React, Vite and Vitest. Preserve AC1 valid future interval, AC2 at most 120 minutes, AC3 blocked denied, AC4 strict overlap with touching accepted, AC5 immutable bookings, AC6 readable responsive feedback. Add F1 minimum capacity, F2 all selected equipment, F3 blocked never available, F4 empty state, F5 refresh on room switch using selected room bookings. No login, payment, APIs or database. Contract uses rooms.ts, filter.ts and booking.ts with canBook/checkRoom. Return three distinct short exchanges answering: (1) risks and plan, (2) whether to maintain stored result or derive it from current state, (3) explicit test boundaries for equipment and room switching. No fabricated results.
```

## 3. Codebase analysis (Task 1)

### 3.1 Maintainability risks

| # | Risk | Where | Evidence | Priority |
| --- | --- | --- | --- | --- |
| 1 | The answer can outlive the selected room | src/App.tsx | The select calls setRoomId only. check() is the only updater of result. | High |
| 2 | Blocked status is detached from room records | src/App.tsx | useState(false) owns the override even though both records have a blocked field. | High |
| 3 | Validation cannot be tested separately from the form | src/App.tsx, check() | Ordering, duration, overlap and state updates live in one event handler. | Medium |

### 3.2 Improvement plan — before editing

1. Add regression tests for the existing interval decisions, then move the checks into booking.ts.
2. Add tests for filter boundaries and room-specific checks, then introduce rooms.ts, filter.ts and checkRoom.
3. Render matching rooms and derive current feedback from the selected room. Verify the frontend at desktop and phone widths.

### 3.3 One AI suggestion I rejected or modified

| Suggestion | Decision | Why |
| --- | --- | --- |
| Return a reason from checkRoom | Rejected | The fixed signature returns boolean, and F5 can use a derived verdict without changing the public contract. |

## 4. Feature extension (Task 2)

### 4.1 What I added

Four fictional rooms have capacities, equipment, blocked status and separate schedules. The attendee field and equipment checkboxes update the catalog immediately. If no room qualifies, the page explains how to recover and disables the check. After a check, selecting another room re-evaluates the same times using that room's bookings.

### 4.2 Demonstration

| Screenshot | What it shows |
| --- | --- |
| evidence/filter-match.png | Twelve attendees and both Projector and Whiteboard leave A-101 and blocked D-115. |
| evidence/filter-empty.png | Ninety-nine attendees match no room, so the page shows the empty-state guidance. |
| evidence/switch-a.png | At 09:00, A-101 is unavailable for 10:00–11:00 because that time overlaps its booking. |
| evidence/switch-b.png | Switching to B-204 with the same times reports Available immediately. |
| evidence/narrow.png | At 393 pixels the panels stack in portrait and the available result stays readable. |

## 5. Refactoring (Task 3)

See [before.puml](diagrams/before.puml) and [after.puml](diagrams/after.puml).

### 5.1 Module responsibilities after

| Module or component | Responsibility |
| --- | --- |
| src/rooms.ts | Owns four fictional catalog records and the Room type |
| src/booking.ts | Runs the original decisions, and resolves the chosen room for checkRoom |
| src/filter.ts | Filters by minimum capacity and all selected equipment |
| src/App.tsx | Renders controls, current choice, schedule and derived result |
| src/index.css | Handles readable feedback and the phone layout |

### 5.2 Design decisions

| Decision | Alternative I did not take | Why |
| --- | --- | --- |
| Keep blocked rooms visible with a label | Hide them from the catalog | Catalog eligibility still describes capacity and equipment. F3 denies availability in the booking decision. |
| Derive the result after the first check | Store a separate boolean verdict for each click | F5 needs the displayed decision to use the current room and interval on each render. |
| Return a boolean from checkRoom | Return an object with a reason | The specified contract returns boolean and the same result drives existing feedback. |

### 5.3 Duplication removed

| Before | After |
| --- | --- |
| Starter src/App.tsx check() tests start before end for both the error message and the booking decision | The interval ordering rule lives in canBook. App checks only input completeness and displays the decision. |

## 6. Automated tests (Task 4)

### 6.1 Test plan

| ID | Test title | Input → expected |
| --- | --- | --- |
| AC1 | AC1 rejects reversed, zero-length and past intervals | Reversed, equal and nonfuture times → false |
| AC2 | AC2 B1 accepts exactly 120 minutes | 600–720 → true |
| AC3 | AC3 rejects a blocked room | Blocked room → false |
| AC4 | AC4 B3 accepts contact at either endpoint | Both adjacent intervals → true |
| AC5 | AC5 keeps booking input unchanged | Overlap check → false and original equals snapshot |
| F1 | F1 B5 includes exact capacity | Capacity 12 for 12 attendees → included |
| F2 | F2 requires all selected equipment | Request projector and whiteboard → only A and D |
| F3 | F3 denies a blocked room even when it matches | D matches requirements → false availability |
| F4 | F4 returns no rooms when the capacity is impossible | 99 attendees → empty |
| F5 | F5 checks the selected room against the same interval | A → false, B → true, unknown → false |
| B1 | AC2 B1 accepts exactly 120 minutes | 600–720 → true |
| B2 | B2 rejects 121 minutes | 600–721 → false |
| B3 | AC4 B3 accepts contact at either endpoint | Request 600–660 and boundary contacts → true |
| B4 | B4 rejects an overlap | Request 600–660 intersects 650–700 → false |
| B5 | F1 B5 includes exact capacity | Capacity 12 with 12 attendees → included |
| B6 | B6 excludes capacity one below | Capacity 11 with 12 attendees → excluded |
| INT | INT checks a room returned by the filter | Filter for 8 and whiteboard, then check B → true |

### 6.2 Commands

```sh
npx vitest run
npm test
npm run build
npm run dev -- --host 127.0.0.1 --port 8062
```

The suite runs real rule modules with a fixed fixture. Playwright drove the local Vite page for the five evidence captures. It checked the selected room, exact time values, feedback, and no horizontal overflow at 393 pixels. See [browser.txt](evidence/browser.txt).

### 6.3 Final run

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/sis-04/app

 ✓ tests/booking.test.ts (7 tests) 3ms
 ✓ tests/catalog.test.ts (7 tests) 4ms

 Test Files  2 passed (2)
      Tests  14 passed (14)
   Start at  20:22:30
   Duration  266ms (transform 73ms, setup 0ms, collect 110ms, tests 6ms, environment 0ms, prepare 115ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

## 7. Quality evaluation (Task 5)

| Measure | Original | Final | How I obtained it |
| --- | --- | --- | --- |
| Automated tests passed / total | 0/0 | 14/14 | Compare actual runs in §1.1 and §6.3 |
| Duplicated logic locations removed | 1 site with repeated ordering validation | 0 remaining duplicate sites of that rule | Inspect the source at the baseline commit and compare the single row in §5.3 |
| Code structure: modules and their responsibilities | 3 src files, including one App that owns data, rules and rendering | 6 src files with catalog, filter and booking in their own modules | Compare git ls-tree of the baseline against git ls-files under app/src |
| Remaining limitation | Baseline had no automated tests | Browser captures use one Chromium build and one phone width | Read the baseline run and inspect the browser check at 393 pixels |

## 8. AI evidence appendix

### 8.1 Exchange 1

**Tool and model:** Codex review agent, not displayed
**Date:** 2026-12-11
**Purpose:** Plan the extraction and identify risks.

**Prompt:**

```text
SIS 04 planning review. Read only and do not edit. Context: app/src/App.tsx starter owns two room records, literal blocked override, saved result, time inputs, rendering and inline interval checks. package.json has React, Vite and Vitest. Preserve AC1 valid future interval, AC2 at most 120 minutes, AC3 blocked denied, AC4 strict overlap with touching accepted, AC5 immutable bookings, AC6 readable responsive feedback. Add F1 minimum capacity, F2 all selected equipment, F3 blocked never available, F4 empty state, F5 refresh on room switch using selected room bookings. No login, payment, APIs or database. Contract uses rooms.ts, filter.ts and booking.ts with canBook/checkRoom. Return three distinct short exchanges answering: (1) risks and plan, (2) whether to maintain stored result or derive it from current state, (3) explicit test boundaries for equipment and room switching. No fabricated results.
```

**Output used:**

```text
Extract the two existing room records and their bookings into rooms.ts. Put minimum-capacity and all-equipment matching in a pure filter.ts. Put the booking rules in booking.ts, with checkRoom returning the reason for rejection and canBook exposing the Boolean outcome. Keep rendering and input state in App.tsx.

The main risks are stale feedback after switching rooms, a blocked room appearing available through a filter, and changing the interval boundaries during extraction. Preserve the strict overlap condition, allow exactly 120 minutes, and ensure booking checks leave the fixture data intact. Verify readable feedback and the empty state at a narrow viewport.
```

**Problems found:** Returning a reason from checkRoom would change its fixed Boolean contract.
**Changes made:** Kept checkRoom Boolean and passed the room's own fields to canBook.
**Verified by:** F3, F5, B1 through B4 and the selected-room browser evidence.

### 8.2 Exchange 2

**Tool and model:** Codex review agent, not displayed
**Date:** 2026-12-11
**Purpose:** Validate derived room feedback after a filters change.

**Prompt:**

```text
Separate SIS 04 exchange: review this UI plan without tools or edits. A user clicks Check once. The button sets checked=true while the displayed verdict is derived from room id, current/start/end and room bookings on every render. Is this design enough for F5 when filters remove the current room? Give one specific fallback and test and avoid claiming it ran.
```

**Output used:**

```text
Deriving the verdict handles room switching as long as the effective room selection also follows the filtered list. If a filter removes the selected room, select the first remaining room and recalculate against its bookings. If no rooms remain, clear the selection and verdict and show the empty state.
```

**Problems found:** The proposed specific A-to-B equipment fixture would need a filter item unique to B. The current catalog does not use that particular transition.
**Changes made:** Resolve the selected room against matches, fall back to the first match, and hide the verdict when the list is empty.
**Verified by:** Browser checks for no matches, no actionable check, and changed verdict on room switch.

### 8.3 Exchange 3

**Tool and model:** Codex review agent, not displayed
**Date:** 2026-12-11
**Purpose:** Check the test boundaries around equipment and availability.

**Prompt:**

```text
Separate SIS 04 test-design exchange, read only without tools. The fixture has A with projector+whiteboard and booking 10:00–11:00, B with whiteboard and no bookings, and blocked D with both items. What two assertions catch any-item equipment filtering and stale room-selection feedback? Do not claim any runs.
```

**Output used:**

```text
1. With **projector** and **whiteboard** selected, expect the available-room list to contain only **A**. Including **B** would expose an any-item match. Including blocked **D** would expose a separate availability-filter bug.
2. With the equipment filter cleared and the clock before 10:15, check **10:15–10:45** in **A** and expect an overlap denial. Switch to **B** without changing the times or clicking **Check** again, and expect an available verdict immediately.
```

**Problems found:** The catalog is a requirements match list. Including D as visibly blocked is allowed when its equipment and capacity qualify.
**Changes made:** Test F2 and F3 separately and retain the same interval in both room-switch screenshots.
**Verified by:** F2 expects A and D, F3 denies D, and the browser shows A unavailable and B available for 10:00–11:00.

## 9. Checker results and known fails

| Check | Why it still fails |
| --- | --- |
| None | Automated checks are recorded in submission.yml. The checker does not assess authorship. |

## 10. AI reflection (Task 6)

*Drafted by Codex at the student's request. The worksheet calls for a student-authored reflection.*

The context supplied to the assistant included the starter's room records, time inputs, inline interval checks and stored result. It also included all six rules to preserve and the five catalog requirements. That context mattered because a suggestion can improve the interface while still changing the behavior the assignment asks to keep.

The useful suggestion was to derive the displayed verdict from the selected room and current times. The old component could show a result from the previous room because the change handler updated only the identifier. The new component keeps a flag for the first check and recomputes against the effective room. One proposal was to return an explanation object from checkRoom. That would change the specified Boolean interface. The test suggestion to exclude blocked rooms also confused matching requirements with being available. The final design labels qualifying blocked rooms and refuses them in the booking rule.

The execution evidence includes a baseline with no tests, fourteen successful rule tests, a production build and a real browser switch from A-101 to B-204. The original time interval stays the same. The capacity and overlap boundary tests protect decisions that are easy to change during extraction, including allowing exactly 120 minutes and touching endpoints. The next improvement would be to commit a repeatable browser test for automatic selection when filters exclude the current room, and run it at multiple viewport sizes.
