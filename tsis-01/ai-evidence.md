# TSIS #01 — AI Evidence

One complete reviewing-agent exchange is recorded below. CP3 stores the first code output as commit `25f95cb`. Complete unedited records for planning, implementation, testing, debugging and refactoring remain outstanding. [Prepared English prompts and a recording template](ai-prompts.md) are available for follow-up exchanges.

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
