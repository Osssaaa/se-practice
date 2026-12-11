# SIS #06 — Report

**Name:** Ospanali Nurtayev  
**Group:** 16-19  
**Date:** 2026-12-11

## 1. Setup

| | |
| --- | --- |
| Application | Booth Quote. Calculates the cost of using a fictional recording booth. |
| The feature | Return a quote or a structured error for one requested session. |
| Starting version | new |
| Code-based stack | Python 3.12.14, standard library HTTP server |
| Low-code platform and plan | Node-RED 5.0.10, free open-source self-hosted edition |
| Assistant | OpenAI Codex |
| Exact model | not displayed |
| Environment | Codex Cloud Linux, Chromium 156, Node.js 24.22.3, npm 11.19.1 |

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

A volunteer at a fictional community recording studio needs to give visitors a consistent estimate for using a booth. The volunteer already knows the proposed duration, the minute rate and whether the booth can be offered. Mental arithmetic during a busy session creates opportunities for inconsistent totals, and an unavailable booth can be mistaken for one that the volunteer can offer. Booth Quote gives the volunteer or a small kiosk client a single answer for the same inputs every time.

The feature receives three fields and returns either a price or an error that the client can display. It checks the duration and rate before checking availability. An unavailable booth produces a distinct answer so the client can ask the visitor to select another time. A successful answer gives a decimal string with exactly two digits after the point, which keeps cents visible even for whole totals. Repeating the same request produces the same price and creates no reservation or other record.

The exercise covers a local HTTP endpoint and example inputs supplied by a local client. A scheduling calendar, customer records, login, taxes, payment, real currency and persistent bookings are outside the scope. Rates and availability are explicit fictional inputs. The contract covers the quote route only.

### 2.2 Acceptance criteria

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid available session returns the exact two-decimal product | normal | T1 verifies HTTP 200 and 150.00 |
| AC2 | Both bounds for duration and rate are accepted | normal | T2 and T3 verify the two endpoints |
| AC3 | Missing, malformed and out-of-range fields produce HTTP 400 and a null total | invalid input | T4 through T6 and R1 through R3 |
| AC4 | Valid input for an unavailable booth returns HTTP 409 without a price | failure | T8 checks HTTP status and body |
| AC5 | Repeating a valid request produces the same response | normal | Compare T1 and T7 in each run |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs | GET /quote with exactly one value per field. Minutes is 1–3 ASCII digits and 1–480 inclusive. Rate is 1–3 ASCII digits, a dot and two digits, within 0.01–100.00. Available is yes or no, case-sensitive. Query limit is 256 characters. |
| Outputs | JSON with status and total. Total is a string with two decimal places for success and null for errors. |
| Rules | Validate before checking availability. Calculate minutes × rate if available. Calls are stateless. |
| Error feedback | HTTP 400 INVALID for invalid fields and HTTP 409 UNAVAILABLE for well-formed unavailable requests. |

| # | Input | Expected result |
| --- | --- | --- |
| 1 | 60, 2.50, yes | 200 OK, 150.00 |
| 2 | 481, 2.50, yes | 400 INVALID, null |
| 3 | 60, 2.50, no | 409 UNAVAILABLE, null |

## 3. Task 2 — code-based implementation

### 3.1 Structure

| Part | File in code/ | What it does |
| --- | --- | --- |
| Input validation | code/server.py | validate parses fields and checks types, range and cardinality |
| Core logic | code/server.py | quote returns the domain status and computes the price using Decimal |
| User-facing output | code/server.py | Handler.respond serializes the response and writes HTTP headers |

### 3.2 Build and run

From `sis-06`, run the server and use a second terminal for curl.

```sh
python3 code/server.py
curl -sS 'http://127.0.0.1:8060/quote?minutes=60&rate=2.50&available=yes'
```

### 3.3 Demonstration

[code-quote.png](evidence/code-quote.png) records the live HTTP response for the ordinary 60-minute quote. The shared runner captures the same result and the boundary and failure cases in [functional.txt](evidence/functional.txt).

### 3.4 AI prompts, edits and my own decisions

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | The user requested one identical code and low-code feature, common tests, read-only review and security evidence | This defined the scope and deliverables |
| 2 | decision | Codex selected a fictional booth and a stateless HTTP contract | Both platforms can expose an HTTP endpoint and consume the same fixtures |
| 3 | edit | Codex enforced exact fields and one value per field after the review | The original parser accepted ambiguous and unexpected inputs |

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Node-RED 5.0.10 |
| Plan | free, open-source self-hosted |
| Built-in AI used? | no, the external assistant authored the importable flow |
| Export in lowcode/ | flows.json, with settings.js and an npm lockfile for reproduction |

### 4.2 Configuration

| Part | How I configured it |
| --- | --- |
| Inputs | An HTTP In node receives the same GET query |
| Rules | A Change node evaluates validity and a Switch node selects 400, 409 or 200 |
| Outputs | Three Change nodes assign the status and body and one HTTP Response node emits JSON |
| Sample data | The shared runner sends the same fictional inputs to port 8061 |
| Expressions | JSONata checks types, shape and bounds, then formats the multiplication to two places |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| The editor is an administrative service | Bind it to loopback and use a temporary runtime directory |
| The builder uses JSONata number arithmetic | Bound inputs and format the result, then check cent-level boundaries against the Python version |

### 4.4 Incomplete, mocked or simulated

None. The local HTTP flow executed each recorded request. Availability is intentionally supplied as an input to both implementations.
[lowcode-editor.png](evidence/lowcode-editor.png) shows the built-in nodes and their branches. [lowcode-quote.png](evidence/lowcode-quote.png) shows the live HTTP 200 response.

## 5. Task 4 — common test suite

The original eight cases were committed in [97a25d2](https://github.com/Osssaaa/se-practice/commit/97a25d2) before either implementation. R1–R3 are later regression checks in [functional.txt](evidence/functional.txt).

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 60, 2.50, yes | 200 OK 150.00 | 200 OK 150.00 | PASS | 200 OK 150.00 | PASS |
| T2 | boundary | 1, 0.01, yes | 200 OK 0.01 | 200 OK 0.01 | PASS | 200 OK 0.01 | PASS |
| T3 | boundary | 480, 100.00, yes | 200 OK 48000.00 | 200 OK 48000.00 | PASS | 200 OK 48000.00 | PASS |
| T4 | invalid | 481, 2.50, yes | 400 INVALID null | 400 INVALID null | PASS | 400 INVALID null | PASS |
| T5 | invalid | 1.5, 2.50, yes | 400 INVALID null | 400 INVALID null | PASS | 400 INVALID null | PASS |
| T6 | invalid | 60, empty rate, yes | 400 INVALID null | 400 INVALID null | PASS | 400 INVALID null | PASS |
| T7 | repeated | Repeat T1 | 200 OK 150.00 | 200 OK 150.00 | PASS | 200 OK 150.00 | PASS |
| T8 | error | 60, 2.50, no | 409 UNAVAILABLE null | 409 UNAVAILABLE null | PASS | 409 UNAVAILABLE null | PASS |

## 6. Task 5 — agentic code review

### 6.1 The review

A separate agent was explicitly instructed to inspect the original commit read-only. It inspected a Git snapshot and reported no writes. Its workspace technically allowed writes, so this was an instruction-based boundary.

What you sent, exactly

```text
Review the original commit da84dbd as read-only. Do not modify files. Cover correctness, security, maintainability, testing and failure handling. Report the two confirmed validation defects and other findings with their supporting evidence and degrees of certainty.
```

The answer, pasted unedited

```text
Second read-only review, original da84dbd: CONFIRMED correctness: actual probe accepted unknown currency and duplicate minutes, each HTTP tuple (200, OK, 150.00), because set inclusion ignores extra params and [0] ignores later values. CONFIRMED maintainability: minutes and rate are converted at both the range check and the return statement (lines 23–25); parsing once would keep domain rules and returned data aligned. CONFIRMED testing gap: committed VIII-case fixture omits duplicate fields, extra fields and invalid+unavailable (local probe verified validation precedence is correct). CONFIRMED failure behavior: valid unavailable maps to 409/null and invalid maps to 400/null; default route 404 is HTML but an API defect is UNSUPPORTED under /quote-only contract. CONFIRMED security observation: inherited Python standard handler logs raw request line; keep fictional inputs and localhost. PLAUSIBLE concern: one blocking HTTPServer worker and no configured timeout limit readiness for shared deployment. UNSUPPORTED concern: cent-level rounding discrepancies in Python because exact Decimal product formatting returned 0.01 and 48000.00 at both allowed bounds.
```

### 6.2 The findings, investigated

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why |
| --- | --- | --- | --- | --- | --- |
| 1 | Extra fields accepted | correctness | Original snapshot and R1 | confirmed | code/server.py used subset comparison. The original handler returned 200 for currency=credits. |
| 2 | Repeated field silently selected its first value | correctness | Original snapshot and R2 | confirmed | code/server.py took index zero from the parsed values. The original returned 200 for two minutes fields. |
| 3 | Original fixture omitted validation precedence | testing | Compared fixture with R3 | confirmed | code/server.py returned 400 before checking availability. R3 now exercises both conditions. |
| 4 | Source handler logs the request line | security | Inspected live server stderr | confirmed | code/server.py inherits BaseHTTPRequestHandler logging. Use fictional queries. |
| 5 | HTML 404 is a defect | failure handling | Checked the scope of the route contract | unsupported | The JSON contract applies to /quote. Unknown paths fall outside that route. |
| 6 | Number conversion happens twice | maintainability | Read the validate function | confirmed | code/server.py converts both values during the range check and again before returning. |
| 7 | Blocking worker may limit availability | security | Inspected server construction | plausible | HTTPServer is single-threaded. Load behavior was outside the local demo. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**
Require exact field names. The implementation combines the two checks in a single guard.

```diff
-    if not FIELDS <= values.keys():
+    if values.keys() != FIELDS or any(len(items) != 1 for items in values.values()):
         return None
```

```text
R1 PASS HTTP 400 {"status": "INVALID", "total": null}
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:**
Check the cardinality of every field before selecting its first value. The same diff also closes finding 1.

```diff
-    if not FIELDS <= values.keys():
+    if values.keys() != FIELDS or any(len(items) != 1 for items in values.values()):
         return None
```

```text
R2 PASS HTTP 400 {"status": "INVALID", "total": null}
```

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Quote integrity, local service availability, source and flow configuration |
| Trust boundaries | HTTP client to local parser, editor to deployed flow, npm registry to installed runtime |
| Attack surfaces | Query parsing, Node-RED editor, dependencies and server request logs |
| Likely misuse | Submit malformed values, try to edit the flow from another local process, send excessive traffic |

### 7.2 Inspection

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Exact fields, range, status and content type | ok | T1–T8 and R1–R3 passed on both implementations |
| Injection or XSS | Application's output path, templates and execution sinks | ok | No shell, SQL or HTML interpolation in /quote. Both implementations return fixed JSON keys and validated totals. |
| Permissions | Node-RED editor and runtime | issue | settings.js binds the unauthenticated editor to loopback. Local processes can still reach it. |
| Public sharing | Service bind addresses | ok | Both services bind to 127.0.0.1. Testing used only local ports. |
| Secrets | Source, flow and settings | ok | No credential nodes, private API keys or external accounts used. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Looks for risky patterns in source without running it | Bandit 1.9.4 over Python code | Zero findings in 47 lines. Node-RED expressions were inspected manually. [Output](evidence/sast.txt) |
| DAST | Sends requests to the running service and evaluates responses | Shared local HTTP checks for invalid inputs, status and content type | All eight cases and three regressions passed on each side. This was targeted runtime validation. [Output](evidence/functional.txt) |
| SCA | Checks the dependency inventory for published security advisories | npm audit on the pinned Node-RED dependency tree. Python uses its standard library. | 22 moderate and 8 high npm findings. Public deployment remains out of scope. [Output](evidence/sca.txt) |

### 7.4 Agent tool permissions and prompt-injection exposure

The implementation assistant could read the workspace, run local commands, edit the project and use authenticated Git operations for the requested pull request. The review agent received a read-only instruction and inspected the original commit. No quote request is sent to a model at runtime. Repository text, imported flows and editor logs could reach a future assistant during review. Treat that material as untrusted data and use an enforced read-only checkout for future review.

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

Approximate elapsed hands-on minutes rounded per phase from command and commit times. The work overlapped.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 0 | 1 |
| Implementation | 1 | 1 |
| Debugging | 1 | 1 |
| Testing | 1 | 1 |

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | §5 and functional.txt |
| Customization | Direct control over decoding and Decimal | JSONata validation and node branching | server.py and flows.json |
| Maintainability | Compact textual diff for parser fixes | Visual flow of response branches | review-fixes.diff and flow export |
| Security controls | Loopback and no editor | Loopback editor with no local authentication | settings.js and server.py |
| Portability / versioning | Python stdlib source | JSON export and pinned Node runtime dependency | README files and package lock |
| Cost | Free Python runtime | Free open-source Node-RED | Both launch locally without a subscription |

### 8.3 My selection

**Selected:** code-based

Both approaches passed the same eight cases, so the selection rests on deployment and review. The feature fits into three small Python units with a standard-library runtime. The two validation changes are visible in a short diff. Node-RED makes the response branches easy to see, but its editor and npm advisory inventory expand the maintenance work for this endpoint.

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Extra query fields and duplicate query values accepted |
| Fixes | Require exactly the defined fields and one value per field |
| Remaining limitations | Local demo only, no reservation state or concurrency testing |
| Residual security risks | Local editor access, request logging and Node-RED dependency advisories |

### 9.2 Release decision

**Decision:** Ready with conditions

The selected Python version is ready for a local demonstration using fictional inputs. T1–T8 and R1–R3 support that judgment, including both repaired validation checks. Keep both endpoints on loopback. A public launch would require a production server, a logging policy, and additional verified deployment controls.

## 10. Reflection

*AI-drafted at the student's request. The course worksheet calls for a personally written reflection.*

The most useful part of the AI review was its focus on inputs that looked valid at first glance. The original Python implementation checked that the three required fields were present, so it accepted an extra currency field. It also used the first value when minutes appeared twice. Neither behavior showed up in the eight original cases. The review prompted two regression checks, and the recorded results show that both versions now return HTTP 400 for those inputs.

One review observation needed a scope check. The built-in Python server returned an HTML 404 on unknown paths. The contract only promises structured JSON for the quote route, so the evidence supports documenting that behavior without treating it as a defect in the feature.

Node-RED made the three response branches easy to see, and running the same requests against both versions gave a fair basis for comparison. The Python version still fits this feature better because its validation rules are easy to inspect in a short diff and it avoids the additional Node-RED dependency tree. The npm audit findings matter for deployment even though the functional tests passed.

**Next improvement:** Add a repeatable cross-runtime parity test for canonical query decoding and response precedence.

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | OpenAI Codex, 2026-12-11 |
| Exact model | not displayed |
| Prompt (summary) | User requested one contract, two implementations, comparison and PR evidence |
| Output I used | Python quote endpoint and Node-RED built-in node flow |
| Problems I found in it | The first Python parser accepted unexpected and duplicate fields |
| Changes I made | Codex tightened field validation and added regression coverage |
| Verification sources | Git history, test fixture and live output |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex review agent, 2026-12-11 |
| Exact model | not displayed |
| Prompt (summary) | Read-only inspection of the original Python commit across five areas |
| Output I used | Confirmed original parser behavior and fixture omissions |
| Problems I found in it | HTML 404 does not violate the quote route contract |
| Changes I made | Codex recorded the unsupported finding, fixed two parser defects and ran R1–R3 |
| Verification sources | §6, original snapshot probes and functional.txt |

### 11.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| None | All automated report checks passed. |
