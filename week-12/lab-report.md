# Week 12 — One Contract, Two Builds

**Name:** Ospanali Nurtayev  
**Group:** 16-19  
**Date:** 2026-12-12

## 1. Setup

| Item | Value |
| --- | --- |
| Starting point | week-11 |
| Baseline commit | af08896 |
| Code-based stack | React, TypeScript, Vite and Vitest on Node.js 24 |
| Low-code builder | Node-RED 5.0.10, free self-hosted |
| Assistant | OpenAI Codex |
| Its exact model | not displayed |
| Where the code build ran | Codex Cloud Linux, Chromium for browser tests |

## 2. Task 1 — the baseline

### 2.1 The frozen version

| Item | Value |
| --- | --- |
| Current version | af08896 |
| The availability function | app/src/booking.ts, canBook and availabilityReason |
| The booking data | A-101, existing booking from 10:00 to 11:00, fixed 09:00 clock |
| The behaviour | In the baseline the touching request 11:00–12:00 should be Available. |

### 2.2 The existing checks

```text

> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v3.2.7 /workspace/se-practice/week-12/app

 ✓ src/booking.test.ts (19 tests) 4ms
 ✓ src/availability.test.ts (1 test) 2ms
 ✓ src/explain.test.ts (12 tests) 6ms

 Test Files  3 passed (3)
      Tests  32 passed (32)
   Start at  14:20:42
   Duration  205ms (transform 102ms, setup 0ms, collect 146ms, tests 13ms, environment 0ms, prepare 139ms)

npm notice
npm notice New major version of npm available! 11.19.1 -> 12.2.3
npm notice Changelog: https://github.com/npm/cli/releases/tag/v12.2.3
npm notice To update run: npm install -g npm@12.2.3
npm notice
```

### 2.3 The baseline screenshot

[baseline.png](evidence/baseline.png) shows the Week 11 start/end form and its Available result for the touching interval. The app tree at the frozen commit is identical to Week 11.

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check a room for a start time and duration so that I can choose an available slot.

### 3.2 SC1–SC6, for both builds

| ID | Criterion | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Compare start with now in booking.ts | Compare parsed minute values in the flow |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Validate whole minutes, then apply existing limit | Validate whole minutes, then apply the same limit |
| SC3 | Overlapping bookings are unavailable. | Strict interval comparison in booking.ts | Strict endpoint comparisons against the catalog |
| SC4 | Blocked room is unavailable. | Use roomBlocked before scanning bookings | Use roomBlocked before scanning bookings |
| SC5 | Display a clear decision without changing existing bookings. | Display the verdict and use the read-only schedule | Display the verdict and read the fixed catalog on each check |
| SC6 | Invalid input receives understandable feedback. | Show a reason and instruction | Show the same reason and instruction |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| start | HH:MM in the day | Start time control | Start time control |
| durationMinutes | Positive whole minutes fitting in the day | Numeric text control | Numeric text control |
| roomBlocked | Boolean yes or no | Blocked checkbox | Blocked checkbox |
| now | HH:MM in the day | Current-time control, default 09:00 | Current-time control, default 09:00 |
| bookings | Fixed B1 10:00–11:00 and B2 14:00–15:00 | Frozen TypeScript fixture | Read-only flow catalog |
| isAvailable | Boolean | Result returned by the rule adapter | Boolean response property |
| reasonCode | One of six fixed reason codes | Labelled text in result | Labelled text in result |
| message | Clear sentence | React-rendered text | Browser text node |

Precedence is invalid_time → past_time → too_long → room_blocked → overlap → available. A touching endpoint is permitted.

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in app/ and function | What it does |
| --- | --- | --- |
| Validation | app/src/comparison.ts, validateRequest | Parses two clock strings and unsigned whole minutes and rejects nonpositive and out-of-day intervals. |
| Availability calculation | app/src/booking.ts, availabilityReason | Retains the original rule ordering and strict overlap comparisons. |
| UI display | app/src/App.tsx, App | Collects four inputs and renders the Boolean verdict, reason code and explanatory message. |

### 4.2 How to run it

```sh
cd week-12/app
npm ci
npm run dev -- --host 127.0.0.1 --port 8066
npm test
npm run build
```

### 4.3 The implementation prompt and the answer

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in React and TypeScript. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant received the fixed fixture and contract before the prompt. Excerpt from the file proposal:

```text
Validate start and now as HH:MM and durationMinutes as a positive whole number. Derive the end time, call the deterministic checker, and return { isAvailable, reasonCode, message }. Accept read-only bookings and preserve rule order: invalid_time, past_time, too_long, room_blocked, overlap, available. A booking may end at midnight, and touching endpoints remain available.
```

### 4.4 Every changed file, decided

| File | Change | Decision | Why |
| --- | --- | --- | --- |
| app/src/comparison.ts | New boundary parser, frozen fixture and result mapping | modify | Isolates the comparison contract from the Week 11 form adapter. |
| app/src/booking.ts | Read-only booking array type | accept | Existing algorithm, order and comparisons are unchanged. |
| app/src/App.tsx | Start plus duration controls, clock, reason and bookings | modify | The comparison UI presents only the shared contract. It does not show the optional Week 11 explanation controls. |
| app/src/index.css | Responsive layout and result styling | accept | Keeps fields and feedback readable in portrait. |
| app/src/comparison.test.ts | T1–T8 and malformed input coverage | accept | Tests actual calculation and immutable bookings. |
| app/README.md | Launch, test and build commands | accept | Describes the new view and reproducible setup. |

### 4.5 Desktop and narrow screens

[Desktop](evidence/code-desktop.png) shows the available 11:30 request. [Narrow](evidence/code-narrow.png) shows the 13:00–14:00 touching request at 393 px, with the same rule outcome and no horizontal overflow.

## 5. Task 4 — the low-code build

### 5.1 The builder

| Item | Value |
| --- | --- |
| Builder | Node-RED 5.0.10 |
| Plan | Free open-source self-hosted distribution |
| Built-in AI used | no |
| Export | lowcode/flows.json with settings.js and the pinned runtime package files |

### 5.2 The configuration

| Item | Configuration |
| --- | --- |
| Start-time control | Native time input defaulting to 11:30 in the Template node |
| Duration control | Numeric text input defaulting to 60, read by form wiring |
| Room-status control | Checkbox mapped to the literal true or false argument |
| Current-time control | Native time input defaulting to 09:00 |
| Bookings data | A Change node loads two read-only catalog entries. The schedule endpoint reads the same node. |
| Availability workflow | HTTP In → catalog → Switch → Validate fields → Evaluate precedence → Build verdict JSON → HTTP Response |
| Expressions or scripts | All three JSONata expressions and the renderer script are shown below. |

Validate fields

```jsonata
(
  $q := req.query;
  ($type($q.start) = "string" and $type($q.now) = "string"
  and $type($q.durationMinutes) = "string" and $type($q.roomBlocked) = "string")
  ? ($exists($match($q.start, /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/))
  and $exists($match($q.now, /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/))
  and $exists($match($q.durationMinutes, /^[0-9]{1,4}$/))
  and $q.roomBlocked in ["true", "false"])
  : false
)
```

Evaluate precedence

```jsonata
(
  $q := req.query;
  valid ? (
    $minutes := function($t) { $number($substring($t, 0, 2)) * 60 + $number($substring($t, 3, 2)) };
    $s := $minutes($q.start);
    $n := $minutes($q.now);
    $d := $number($q.durationMinutes);
    $e := $s + $d;
    $d = 0 or $e > 1440 ? "invalid_time" :
    $s <= $n ? "past_time" :
    $d > 120 ? "too_long" :
    $q.roomBlocked = "true" ? "room_blocked" :
    $count(bookings[$s < end and $e > start]) > 0 ? "overlap" :
    "available"
  ) : "invalid_time"
)
```

Build verdict JSON

```jsonata
(
  $messages := {
    "available": "Room A-101 is available for this interval.",
    "invalid_time": "Enter valid times and a positive whole-minute duration within the day.",
    "past_time": "Choose a start time later than the current time.",
    "too_long": "The duration cannot exceed 120 minutes.",
    "room_blocked": "Room A-101 is blocked.",
    "overlap": "The interval overlaps an existing booking."
  };
  {"isAvailable": reasonCode = "available", "reasonCode": reasonCode, "message": $lookup($messages, reasonCode)}
)
```

Template wiring

```js
const form = document.querySelector('form');
const result = document.querySelector('.result');
const available = document.querySelector('[data-available]');
const reason = document.querySelector('[data-reason]');
const message = document.querySelector('[data-message]');
let requestId = 0;
form.addEventListener('input', () => { requestId++; result.hidden = true; });
form.addEventListener('submit', async event => {
  event.preventDefault();
  const id = ++requestId;
  const query = new URLSearchParams(new FormData(form));
  query.set('roomBlocked', String(form.elements.roomBlocked.checked));
  try {
    const response = await fetch('/check?' + query);
    if (!response.ok) throw new Error('Check failed');
    const data = await response.json();
    if (id !== requestId) return;
    available.dataset.available = String(data.isAvailable);
    available.textContent = data.isAvailable ? 'Available' : 'Unavailable';
    reason.textContent = data.reasonCode;
    message.textContent = data.message;
    result.className = 'result ' + (data.isAvailable ? 'available' : 'unavailable');
  } catch {
    if (id !== requestId) return;
    available.textContent = 'Check failed';
    delete available.dataset.available;
    reason.textContent = '';
    message.textContent = 'The local flow could not be reached. Try again.';
    result.className = 'result';
  }
  result.hidden = false;
});
const format = value => [Math.floor(value / 60), value % 60].map(part => String(part).padStart(2, '0')).join(':');
const list = document.querySelector('#bookings');
fetch('/bookings').then(async response => {
  if (!response.ok) throw new Error('Schedule unavailable');
  const bookings = await response.json();
  for (const [index, booking] of bookings.entries()) {
    const item = document.createElement('li');
    item.dataset.booking = booking.start + '-' + booking.end;
    item.textContent = 'B' + (index + 1) + ' · ' + format(booking.start) + '–' + format(booking.end);
    list.append(item);
  }
}).catch(() => { list.textContent = 'Schedule could not be loaded.'; });
```

The [form capture](evidence/lowcode-form.png) shows T1. The [editor capture](evidence/lowcode-editor.png) shows the real flow.

### 5.3 What the builder cannot implement

| Requirement or limitation | What I did instead |
| --- | --- |
| Native form components are absent from the bundled palette | Used the built-in Template node with HTML controls and same-origin browser wiring. All booking decisions remain in visual Change nodes. |
| Sharing the editor requires separate operations and access control | Ran the demo on loopback and exported a reusable JSON flow. A dashboard palette or paid hosting was unnecessary. |

### 5.4 Incomplete, mocked or simulated

None in the acceptance runs. The shared schedule is fictional fixed data. The browser submitted actual requests to the running Node-RED flow.

## 6. Task 5 — the identical tests

Browser assertions verified the displayed Boolean, reason and message. T8 inspected the schedule after seven requests and also read the Node-RED schedule directly. [Browser log](evidence/browser.txt).

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · available | true, available | PASS | true, available | PASS |
| T2 | 10:30, 60 min | Unavailable · overlap | false, overlap | PASS | false, overlap | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · room_blocked | false, room_blocked | PASS | false, room_blocked | PASS |
| T4 | 11:30, 0 min | validation error · invalid_time | false, invalid_time and correction text | PASS | false, invalid_time and correction text | PASS |
| T5 | 11:30, 121 min | validation error · too_long | false, too_long and duration limit | PASS | false, too_long and duration limit | PASS |
| T6 | 08:00, 30 min | validation error · past_time | false, past_time and clock guidance | PASS | false, past_time and clock guidance | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · available | true, available | PASS | true, available | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · unchanged | B1 600–660 and B2 840–900 unchanged | PASS | B1 600–660 and B2 840–900 unchanged | PASS |

The code suite also passed [41 Vitest tests](evidence/code-tests.txt), including the 32 inherited tests.

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

[Elapsed phase notes](evidence/timing.tsv) are rounded to the nearest whole minute. The code setup includes its baseline run and capture. The Node-RED implementation window is estimated from the end of the code build to the first flow export and includes preparation. Debugging windows include the build or initial checks and harness preparation. Testing includes successful automated execution. These were short, partially interleaved windows on cached tools, so the rounded numbers are observations of this session rather than independent productivity benchmarks.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 0 | 0 |
| Implementation | 1 | 2 |
| Debugging | 0 | 1 |
| Testing | 0 | 0 |

### 7.2 Results

| Measure | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed | 8/8 | 8/8 |
| Unresolved defects in the tested scope | 0 | 0 |

### 7.3 Review, export and version control

| Item | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | TypeScript and CSS diffs, Vitest and browser observations | Inspect node wiring visually, read the JSONata diff and rerun the browser checks |
| How it is exported | Vite produces a static bundle | Node-RED flow JSON plus runtime settings and locked installation |
| How it is version-controlled | TSX, TS, CSS and lockfile in Git | Flow JSON, settings and lockfile in Git |

### 7.4 Measured or impression

| Statement | Kind |
| --- | --- |
| Both browsers passed eight cases and the code unit suite passed 41 checks | measured |
| The Node-RED editor made the route from request to response easier to scan | impression |

## 8. Task 7 — the security review

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Entered letters, a negative duration and an image-tag-shaped string in the local duration form | ok | ok | All three returned invalid_time. No supplied string became output markup and no dialog appeared. |
| Permissions and public sharing | Checked bound host and editor settings | ok | issue | Both bind to loopback. The local Node-RED editor has no login and should stay local. |
| Secrets | Inspected source, flow and runtime settings | ok | ok | No credential bindings or key files are required for either build. |
| Connector access | Inspected app imports and flow nodes | ok | ok | The code uses local data. The flow uses only same-origin calls and no external connector nodes. |
| Dependency and platform updates (SCA) | Ran npm audit on each locked dependency graph | issue | issue | Code tooling: 5 findings, 2 critical. Node-RED graph: 30, 8 high. The self-hoster must apply upstream Node-RED updates. |
| Safe manual runtime checks (DAST) | Exercised malformed-input handling and verified no payload reflection in both local UIs | ok | ok | Scope was limited to the three cases and schedule immutability. See browser.txt. |

**Only my own builds and my own account were tested:** yes. No hosted account was needed and no external system was scanned.

Raw audits: [code](evidence/code-audit.txt) and [Node-RED](evidence/lowcode-audit.txt). The reports indicate advisory presence, which does not establish runtime reachability.

## 9. Comparison and recommendation

### 9.1 The comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | Same T1–T8 and messages in browser.txt |
| Build and repair time | 1 min | 3 min | Sum of rounded implementation and debugging windows in §7 |
| Customization | Direct type-safe control over booking and validation | Visual nodes for logic and a custom form template | comparison.ts and flows.json |
| Security controls | Loopback development server, no editor | Loopback runtime and unauthenticated local editor | Runtime commands, settings.js and advisories in §8 |
| Versioning / portability | Source plus locked Node tooling, static build | JSON export plus compatible Node-RED runtime and settings | Both README files and lockfiles |
| Ongoing cost | No paid license, ongoing dependency review | Free self-hosted, runtime operation and updates | Local run, no hosting cost measured |

### 9.2 The comparison prompt and the answer

The assistant received the evidence summary below with the comparison prompt.

```text
Practice 12 read-only comparison, no edits. Evidence: code React/Vite reuses Week 11 booking module; Node-RED 5.0.10 self-hosted free uses JSONata Change nodes, JSON export, small HTML template/JS for wiring and an unauthenticated editor bound to loopback. Both delivered 8/8 browser cases incl. unchanged B1/B2 and 3 malformed duration checks; code Vitest 41/41. Recorded windows rounded to minutes: build+repair code 1, Node-RED 3 (elapsed estimates, timing overlap possible). npm audit code tooling has 5 advisories incl. 2 critical; Node-RED graph has 30 incl. 8 high. No remote exposure, neither requires external connectors/credentials. Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

```text
Both implementations meet the requirements exercised by the eight browser cases, including unchanged B1/B2 behavior and the three malformed-duration checks. The React/Vite version also passed 41 Vitest cases. Those unit tests give the code version additional regression evidence. They do not establish a behavior gap in Node-RED.

| Area | React/Vite | Node-RED |
|---|---|---|
| Correctness | Passed 8/8 browser cases and 41/41 Vitest cases. Reuses the Week 11 booking module. | Passed the same 8/8 browser cases. The evidence establishes agreement on those cases. |
| Maintainability | Booking logic lives in a reusable module and has a separate test suite. | The JSON export preserves the flow, JSONata rules, and HTML/JS wiring for review. The visual editor helps trace routing. Rule and template changes still require regression tests. |
| Portability | Requires compatible Node/npm tooling to install, test, and build. The browser app is produced as a separate bundle. | Requires a compatible Node-RED runtime, flow import, and matching settings. Separate the JSON export from the environment configuration when documenting restoration. |
| Cost | Build and repair took approximately 1 minute in the recorded window. No external connector or credential was required. | Build and repair took approximately 3 minutes. Node-RED 5.0.10 was free and self-hosted. Neither estimate measures hosting or maintenance costs, and the windows may overlap. |
| Security | No remote exposure or credentials were observed in the tested setup. npm audit reported five tooling advisories, including two critical. | No remote exposure or credentials were observed in the tested setup. The editor is unauthenticated and bound to loopback. npm audit reported 30 advisories, including eight high. |

**Unsupported assumptions and evidence needed**

- **The implementations agree on all inputs.** Verify with the same independently specified cases across boundary, malformed, and previously valid requests. Compare both the displayed outcome and deterministic reason.
- **The Node-RED export restores the full demo by itself.** Import into a clean Node-RED 5.0.10 instance, apply the documented settings, and rerun the browser suite. Record any required nodes or configuration missing from the export.
- **The observed effort is representative.** Repeat a scoped change from clean copies, time each phase separately, and include the time needed to verify parity. The present windows are approximate and too short for broad productivity claims.
- **Advisory counts identify the safer deployment.** Map each advisory to its dependency path, runtime scope, affected configuration, and whether the component is reachable in the built React app, an internal developer process, or the running Node-RED service.
- **The loopback editor is inaccessible to everyone else.** Verify the listening address and whether a proxy, container port mapping, or forwarded port exposes the editor. A local process can still reach an unauthenticated loopback endpoint.
- **Neither implementation makes outbound requests.** The evidence establishes that neither requires credentials or external connectors. Verify runtime network traces and inspect the flow, frontend bundle, and deployed settings before making an outbound-isolation claim.

For this feature, prefer React/Vite for continued development. It reuses existing booking rules and has direct unit regression coverage while matching the tested Node-RED behavior. Node-RED remains a viable local demo when visual flow inspection is useful. Review the relevant advisories and the actual runtime configuration before any shared deployment.
```

### 9.3 Its claims, checked

| Claim | What I checked | Label |
| --- | --- | --- |
| Both match the eight exercised cases, with 41 additional code-suite passes recorded in total | Compared browser.txt and code-tests.txt | confirmed |
| Local processes can still reach the unauthenticated loopback editor | Chromium reached /editor/ directly from the cloud machine | confirmed |
| A different host can restore the flow with compatible runtime and settings | Restored it locally in a temporary runtime directory. No different host was tested. | plausible |
| The reported counts identify a safer deployment | Audits list different dependency graphs and do not establish reachable production behavior | unsupported |

### 9.4 My recommendation

**Recommended:** code-based

Both builds passed 8/8, including the strict T7 boundary and T8 schedule check. Continue with the code version because it retains the tested Week 11 rule engine, has 41 unit tests and needed one rounded minute of build and repair in this session versus three for Node-RED. Keep the visual flow as a useful local demonstration. The five code advisories still need triage before deployment, including whether any affect the intended use outside development tooling.

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| None | Both official checks pass. Runtime advisories remain disclosed separately. |

## 10. Reflection

*Drafted by Codex. The worksheet requests the student's own reflection.*

The comparison made the booking boundary easier to reason about because both pages had to produce the same Boolean, reason and message. T7 was especially useful: a change from a strict overlap check to inclusive comparisons would immediately turn an adjacent interval into a false rejection. T8 tested a different property, since matching verdicts alone would not detect writes to the schedule. The AI proposal offered to keep the optional explanation in the code UI, but that would make the two tested interfaces less comparable. The test results support parity for these inputs only. The dependency audit also made it clear that a visual editor's exposed surface matters alongside which advisories appear in the lockfile.
