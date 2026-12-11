# TSIS #01 — AI Evidence

The first exchange records the original agent review. CP3 stores the first code output as commit `25f95cb`. Exchanges 2–6 are actual post-launch prompts and complete final responses from Codex. The evaluations of those five exchanges were drafted by Codex and await the project owner’s own evaluation. These exchanges document follow-up analysis after release. [Prompt drafts and the recording template](ai-prompts.md) are also available.

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | OpenAI Codex, GPT-6 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | CP3 site and requirements/design in report §§2–4 |

### Prompt

```text
Review CP3 prototype at /workspace/se-practice/tsis-01/site against report §§2–4 requirements, privacy/security, accessibility, maintainability. Read only. Return actionable suggestions and source evidence, including any optional design trade-offs. This exact prompt and complete response will be recorded.
```

### Response

````markdown
1. **Keep the mobile visual order aligned with keyboard order.** At widths up to 42rem, CSS moves the language group ahead of navigation while the DOM and Tab order remain brand → navigation → language. Align the two orders and verify the sequence at 360px. `site/index.html:15–21`, `site/style.css:51`.
2. **Match the language buttons’ visible and accessible names.** `ҚАЗ`, `РУС` and `ENG` differ from their `aria-label` values, which can make the visible labels ineffective for voice control. Use the same text for both or start each accessible name with its visible label. `site/index.html:18–20`.
3. **Apply the English dictionary when the saved locale is missing or unavailable.** Currently a fresh visit takes visible English text from the HTML, while language switching uses the dictionary. Boot through the dictionary whenever JavaScript works, retain the HTML as a no-JavaScript fallback and test key parity. `site/app.js:19–35,58`.
4. **Add a Content Security Policy for the published page.** The calculator prevents submission and has no named input, and it uses `textContent` for output. A policy restricting scripts and styles to the same origin and using `form-action 'none'` would enforce the local-only design in the browser. Prefer a response header when hosting supports it. `site/index.html:8–10,38–44`, `site/app.js:14–16,45–55`.
5. **Keep the single-page locale design unless translated no-JavaScript pages become a requirement.** Separate pages would add translated fallback and shareable locale URLs, but they would also duplicate markup and complicate preserving the current section. The current approach already updates the document language, metadata and result without changing the URL. `site/app.js:19–42`.

The parser rejects empty, malformed and out-of-range scores. The application stores only the locale preference. The four runtime assets total 13,941 bytes, within the 100 KB budget. HTTPS and the behaviour of the deployed site remain to be verified on InfinityFree.
````

### My evaluation

Codex reproduced the mobile order discrepancy in the code, changed the DOM order, and verified the revised control sequence on Chromium. The team applied the locale fallback and CSP changes, then reran all local browser checks. Hosted verification is pending.


## Exchange 2

| | |
| --- | --- |
| Phase | planning |
| Tool and model | OpenAI Codex, GPT-6 |
| Date | 2026-12-11 UTC (post-launch follow-up) |
| Context given | report.md sections 2–3, including acceptance criteria and checkpoint plan |

### Prompt

````text
Review the requirements and delivery plan for my TSIS #01 personal website, Software in Practice. It is a static three-language site in Kazakh, Russian, and English, running on mobile and desktop and hosted on an InfinityFree HTTPS subdomain. Use sections 2 and 3 of /workspace/se-practice/tsis-01/report.md as the baseline. Identify three ambiguous requirements or acceptance criteria, propose observable replacements using the existing IDs, and show how each replacement fits into the checkpoint plan. Keep the two repository projects and sample-score calculator in scope. Do not add an account, analytics, or private student information. Read only. Return at least 80 words of feedback and explain one trade-off.
````

### Response

````markdown
1. **AC-01 — project links.** “Visible” does not establish whether the links are usable or point to the intended work. Replace with: “Given the home page, when I select Work, the URL fragment becomes `#work`. The section contains exactly two project entries, and their links lead to `week-01` and `week-08` in the public `se-practice` repository.” Assign the anchor and destinations in CP2, implement them in CP3, assert them in CP4, and open both from the hosted page in CP5.
2. **AC-02 — language switching.** A correct root `lang` attribute and preserved hash could still leave most of the page in English. Replace with: “Given `#lab` and a calculated result, when I select Қазақша, the URL still ends in `#lab`, the root language is `kk`, and the heading, input label, calculate button, and existing result use their Kazakh strings.” Map those elements in CP2, test the three locales in CP4, and repeat on HTTPS in CP5.
3. **AC-05 — invalid input.** “Includes 101” could mean a whole score or a substring, and “replaces” leaves the error state underspecified. Replace with: “Given an existing result in Russian, when I replace the input with `25,101` and submit, the result region displays the Russian validation message, the previous mean disappears, and the field has `aria-invalid="true"`. Submitting `0,100` afterward clears that state and displays the mean of 50.” Put both cases into the CP4 test matrix and repeat them on the hosted build in CP5.

One trade-off is that exact values and assigned destinations make the tests reproducible, while requiring maintenance when wording or repository paths change. Use exact checks for destination, numeric output, and state changes. Check translations against the locale dictionary so a valid copy edit does not require duplicating every string in the tests.
````

### My evaluation

Codex evaluation: the proposed project links are consistent with the repository paths. The locale and recovery suggestions provide observable extra assertions. These are follow-up requirements suggestions, so the historical acceptance criteria and checkpoint record were preserved.


## Exchange 3

| | |
| --- | --- |
| Phase | implementation |
| Tool and model | OpenAI Codex, GPT-6 |
| Date | 2026-12-11 UTC (post-launch follow-up) |
| Context given | site/index.html and site/app.js in the released project |

### Prompt

````text
Inspect the current /workspace/se-practice/tsis-01/site/index.html and app.js for Software in Practice. Propose the smallest implementation change that makes calculator validation clear to keyboard and screen-reader users while preserving the current in-page result, all three languages, and local-only calculation. Explain how to associate any error with the input and how valid input should clear it. Keep the static HTML, CSS, and JavaScript architecture and do not introduce dependencies. Read only. Return a minimal patch or a reason why the existing implementation should remain unchanged, followed by at least 80 words explaining how to verify the recommendation.
````

### Response

````markdown
Associate the result with the input only when it contains an error. The existing `role="status"` can announce both the error and the successful result. Keep focus where the user submitted so keyboard users can continue or return to the field.

```diff
--- a/tsis-01/site/index.html
+++ b/tsis-01/site/index.html
@@
-<input id="scores" aria-describedby="hint result" maxlength="250" autocomplete="off" value="25, 75, 100">
+<input id="scores" aria-describedby="hint" maxlength="250" autocomplete="off" value="25, 75, 100">
--- a/tsis-01/site/app.js
+++ b/tsis-01/site/app.js
@@
-  input.setAttribute('aria-invalid', String(invalid));
   showResult();
+  input.setAttribute('aria-invalid', String(invalid));
+  input.setAttribute('aria-describedby', invalid ? 'hint result' : 'hint');
```

Verify using the keyboard and a screen reader. Tab to the field and check that it reads its label and input-format hint. Enter `25,101` and submit using the Calculate button. Check that the localized error is visible and announced, focus remains on the button, and moving focus back to the field exposes both the hint and error. Inspect the accessibility tree for the invalid state and combined description. Replace the value with `0,100` and submit again. Confirm the mean is 50, the invalid state clears, and the field description reverts to the hint. Repeat in Kazakh, Russian, and English, and confirm the browser’s Network panel shows no requests from either submission.
````

### My evaluation

Codex evaluation: the source confirms that the input references both the format hint and the result even after successful submission. The proposal is specific and can be tested against the existing keyboard workflow. It was left as a follow-up proposal pending a screen-reader check.


## Exchange 4

| | |
| --- | --- |
| Phase | testing |
| Tool and model | OpenAI Codex, GPT-6 |
| Date | 2026-12-11 UTC (post-launch follow-up) |
| Context given | report.md acceptance criteria, tests/browser_checks.py and evidence/browser-results.json |

### Prompt

````text
Read the acceptance criteria in report.md and the tests and results at /workspace/se-practice/tsis-01/tests/browser_checks.py and /workspace/se-practice/tsis-01/evidence/browser-results.json. Suggest a follow-up test matrix for the published InfinityFree site. Cover language switching from inside the calculator and preserving the current section, the mean of 25, 75, and 100, rejecting 101, and the 360-pixel phone layout. For each case give a test ID, steps, an expected result, and a related criterion. Identify which checks the saved evidence already supports and which still need to be run. Read only. Do not invent results. Explain at least one remaining evidence gap.
````

### Response

````markdown
Run these follow-up checks on `https://osa.42web.io/`. Record the final URL, browser and viewport, observed result, and a screenshot or browser trace.

| Test ID | Steps on InfinityFree | Expected result | Criterion | Saved evidence |
| --- | --- | --- | --- | --- |
| H-01 | Use Score Lab navigation to reach `#lab`. Calculate once, then switch to Kazakh, Russian and back to English. | `#lab` remains in the URL. The document language, heading, form label and displayed result follow each selection. | AC-02 | Local T-04, T-05, T-06 and T-09 cover parts of this sequence. Hosted screenshots show translated content, but do not establish the preserved fragment. Run the complete hosted sequence. |
| H-02 | Select English, enter `25, 75, 100`, and submit. | The result reads `Values: 3 · Mean: 66.67`. | AC-04 | Local T-07 passed. The recorded owner screenshot description supports the expected hosted output and shows the domain. Independently verify the submission and HTTPS connection. |
| H-03 | With a valid result already visible, enter `101` and submit. Switch to Kazakh while the error is visible, then correct the input to `0, 100`. | The validation message replaces the previous result and `aria-invalid` becomes `true`. The error switches to Kazakh. The correction displays a mean of 50 and clears the invalid state. | AC-05 | Local T-08 through T-10 passed. The owner reported hosted rejection, without a trace of the exact input, invalid state or correction sequence. Run the complete hosted sequence. |
| H-04 | Set the viewport to 360 × 800 CSS pixels. In each locale, scroll from the header to the footer and check the calculator. | Document width does not exceed the viewport. Navigation, language controls and the calculator remain visible and usable without horizontal scrolling. | AC-03 | Local T-11 passed for all three locales. The owner’s phone report does not record a viewport size or include a screenshot. Run at the specified hosted viewport. |

The saved `browser-results.json` contains local Chromium results. The hosted observations are useful corroboration, but none records the full language-switch sequence, a measured 360px viewport, or an independently verified HTTPS connection. Preserve those details in the hosted run so it can stand on its own.
````

### My evaluation

Codex evaluation: the proposed cases trace directly to AC-02 through AC-05 and distinguish the numeric result visible on the owner’s desktop from the fuller sequences proposed for later testing. No additional hosted pass was counted on the basis of this plan.


## Exchange 5

| | |
| --- | --- |
| Phase | debugging |
| Tool and model | OpenAI Codex, GPT-6 |
| Date | 2026-12-11 UTC (post-launch follow-up) |
| Context given | evidence/hosted-observations.md, site/index.html and site/bundle.py |

### Prompt

````text
Help diagnose the deployment incident on osa.42web.io. The first screenshot showed the HTML and work cards but no dark theme or decorative orbit. A follow-up screenshot showed styling after a single-file build was prepared. Read /workspace/se-practice/tsis-01/evidence/hosted-observations.md, site/index.html, and site/bundle.py. List at least three plausible causes for the original missing stylesheet and give a way to distinguish them using the Network tab or server file listing. Separate the symptoms shown by screenshots from causes that remain unconfirmed. Explain why the single-file build helps without weakening the content security policy. Read only. Give at least 80 words of analysis.
````

### Response

````markdown
The initial screenshot showed that the browser rendered the HTML and work cards, while the dark theme and decorative orbit were missing. The follow-up showed the theme and orbit after the single-file upload. These screenshots establish the visible symptom and recovery. The original stylesheet request was never captured, so its failure mode remains unconfirmed.

| Plausible cause | How to distinguish it |
| --- | --- |
| `style.css` was missing, uploaded to another folder, or had different capitalization. | The Network tab would typically show `404` on the resolved stylesheet URL. Check that the File Manager lists `style.css` beside the served `index.html`, with the exact lowercase name. |
| The stylesheet URL returned a hosting error, challenge, or fallback page. | Inspect the request’s status, redirects, `Content-Type`, and response body. An HTML page returned as `200 OK` can still fail as a stylesheet. |
| A browser or intermediary used stale content. | Enable **Disable cache** in DevTools and reload. Compare the fresh response body and cache headers with the file in the hosting panel. |
| An additional policy supplied by the hosting server blocked the stylesheet. | Look for a CSP violation in the Console, then inspect the policy headers on the HTML response. The source page’s own policy allows a relative stylesheet fetched from the same origin. |

`site/bundle.py` removes the separate CSS and JavaScript requests by embedding their contents in the HTML. It computes SHA-256 hashes of those exact UTF-8 contents and allows only the matching inline blocks. The policy still blocks arbitrary inline scripts and styles without using `'unsafe-inline'`, and keeps `default-src 'none'`, `base-uri 'none'`, and `form-action 'none'`. Regenerate the bundle after source changes so the hashes match the uploaded content.
````

### My evaluation

Codex evaluation: the hashing and embedding steps match the release build script. The suggested diagnostics would be useful if the problem recurs. The original Network log is unavailable, so the plausible causes remain hypotheses and the observations file retains that distinction.


## Exchange 6

| | |
| --- | --- |
| Phase | refactoring |
| Tool and model | OpenAI Codex, GPT-6 |
| Date | 2026-12-11 UTC (post-launch follow-up) |
| Context given | site/bundle.py, site/app.js and tests/browser_checks.py |

### Prompt

````text
Review /workspace/se-practice/tsis-01/site/bundle.py, the locale-switching code in site/app.js, and tests/browser_checks.py for one behaviour-preserving refactor. Focus on keeping translated labels and runtime assets consistent between the local files and the uploaded HTML. Preserve the current section on language change, remembered language, keyboard order, calculator validation, and the content security policy hashes. Compare one small change with keeping the existing implementation. Give a minimal diff if a change is justified, describe how to verify it with existing tests, and explain the trade-off in at least 80 words. Read only. Do not change the published site or claim the proposed diff has been deployed.
````

### Response

````markdown
Keep the locale controller as it is. Both deployment forms already use the same translation dictionary and controller, so moving locale logic would add churn without improving parity. Instead, make the bundler fail if its expected HTML markers change. Today a renamed stylesheet reference or reformatted CSP can make a replacement silently do nothing, leaving an incomplete upload artifact.

```diff
--- a/tsis-01/site/bundle.py
+++ b/tsis-01/site/bundle.py
@@
 def source_hash(content):
     return "'sha256-" + b64encode(sha256(content.encode("utf-8")).digest()).decode("ascii") + "'"
 
 
+def replace_once(html, marker, replacement):
+    if html.count(marker) != 1:
+        raise ValueError(f"Expected exactly one bundle marker: {marker!r}")
+    return html.replace(marker, replacement, 1)
+
+
 def build():
@@
-    html = html.replace("script-src 'self'; style-src 'self'", f"script-src {source_hash(js)}; style-src {source_hash(css)}")
-    html = html.replace('<link rel="stylesheet" href="style.css">', f"<style>{css}</style>")
+    html = replace_once(html, "script-src 'self'; style-src 'self'", f"script-src {source_hash(js)}; style-src {source_hash(css)}")
+    html = replace_once(html, '<link rel="stylesheet" href="style.css">', f"<style>{css}</style>")
@@
-        html = html.replace(line, "", 1)
-    return html.replace("</body>", f"<script>{js}</script>
</body>", 1)
+        html = replace_once(html, line, "")
+    return replace_once(html, "</body>", f"<script>{js}</script>
</body>", 1)
```

Build the original and proposed versions into separate temporary directories and compare the generated HTML byte for byte. Equality establishes that the existing assets, execution order and hashes are preserved. Serve the proposed bundle from a temporary HTTP origin and pass its URL to `tests/browser_checks.py`. The existing suite exercises section preservation, locale persistence, translated labels, calculation and recovery, the stylesheet, and mobile control order. In a temporary copy, rename the stylesheet marker and confirm that the builder exits without creating the output file. The trade-off is that harmless template formatting changes may require updating a marker. That explicit failure is preferable to a successful build that produces an artifact missing a runtime asset. The proposal was reviewed read-only and has not been deployed.
````

### My evaluation

Codex evaluation: the bundler currently uses literal replacements without validating the number of matches, so a marker can change silently. Marker validation is a sensible release-tooling follow-up. The advice was recorded without changing the tagged release or treating the proposed verification as already run.
