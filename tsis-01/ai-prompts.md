# English prompts for TSIS #01

Use one prompt per conversation turn. Attach or paste only the current project files named in the prompt. The project already has a recorded Codex review in [ai-evidence.md](ai-evidence.md). These prompts cover the five other required phases and include an optional second review. They were prepared after launch, so date any new exchanges when they actually happen.

## Planning

Context to attach: report §§2–3 and the requirement summary in README.md.

```text
Review the requirements and delivery plan for my TSIS #01 personal website, Software in Practice. It is a static three-language site in Kazakh, Russian, and English, running on mobile and desktop and hosted on an InfinityFree HTTPS subdomain. Use sections 2 and 3 of report.md as the baseline. Identify three ambiguous requirements or acceptance criteria, propose observable replacements using the existing IDs, and show how each replacement fits into the checkpoint plan. Keep the two repository projects and sample-score calculator in scope. Do not add an account, analytics, or private student information. Return at least 80 words of feedback and explain one trade-off.
```

## Implementation

Context to attach: site/index.html and site/app.js (or the corresponding calculator and language scripts in site/).

```text
Inspect the attached HTML and JavaScript for Software in Practice. Propose the smallest implementation change that makes calculator validation clear to keyboard and screen-reader users while preserving the current in-page result, all three languages, and local-only calculation. Explain how to associate any error with the input and how valid input should clear it. Keep the static HTML, CSS, and JavaScript architecture and do not introduce dependencies. Return a minimal patch or a reason why the existing implementation should remain unchanged, followed by at least 80 words explaining how to verify the recommendation.
```

## Testing

Context to attach: report §7, tests/browser_checks.py and evidence/browser-results.json.

```text
Read the acceptance criteria in report.md section 7 alongside tests/browser_checks.py and the attached browser results. Suggest a small follow-up test matrix for my published InfinityFree site. Cover language switching from inside the calculator, preserving the current section, the mean of 25, 75, and 100, rejecting 101, and the 360-pixel phone layout. For each case give a test ID, steps, an expected result, and the related requirement or criterion. Identify which checks the attached evidence already supports and which still need to be run. Do not invent results. Explain at least one gap in 80 words or more.
```

## Debugging

Context to attach: evidence/hosted-observations.md, site/index.html and site/bundle.py.

```text
Help diagnose a deployment incident on osa.42web.io. The first Firefox screenshot showed the HTML and work cards but no dark theme or decorative orbit. A follow-up screenshot showed the styling after a single-file build was prepared. Read the attached hosted observations, index.html, and bundle.py. List at least three plausible causes for the original missing stylesheet and give a way to distinguish them using the Network tab or server file listing. Separate the symptoms shown by screenshots from causes that remain unconfirmed. Explain why the single-file build helps without weakening the content security policy. Give at least 80 words of analysis.
```

## Refactoring

Context to attach: site/bundle.py, the current site scripts and tests/browser_checks.py.

```text
Review the attached locale-switching code and single-file build script for one behaviour-preserving refactor. Focus on making it easier to keep translated labels and runtime assets consistent between the local files and the uploaded HTML. Preserve the current section on language change, remembered language, keyboard order, calculator validation, and the content security policy hashes. Compare one small change with keeping the existing implementation. Give a minimal diff if a change is justified, describe how to verify it with existing tests, and explain the trade-off in at least 80 words. Do not change the published site or claim the proposed diff has been deployed.
```

## Optional follow-up review

Context to attach: report §§7–9 and the site files relevant to each finding.

```text
Act as a reviewer for my TSIS #01 release. Compare the attached static site code with report sections 7 through 9. Look for accessibility and privacy regressions in the language controls and score calculator, and check whether deployment claims are supported by the evidence. Cite concrete code or evidence for each finding. Distinguish confirmed issues from questions that require testing. Return at least 80 words, sorted by impact, and give an observable verification step for each recommendation.
```

## How to record each real exchange

Copy the template below into [ai-evidence.md](ai-evidence.md) once the exchange is complete. Use the date and model as displayed. Record the exact prompt (at least 10 words) and complete response (at least 30 words). Write at least 20 words of your own evaluation explaining what you accepted, rejected or verified. Save any permitted evidence under `evidence/`. Use a fresh exchange number each time.

````markdown
## Exchange 2

| | |
| --- | --- |
| Phase | planning |
| Tool and model | [Tool and exact model, or model not displayed] |
| Date | [Date when the exchange happened] |
| Context given | [Files or excerpts actually supplied] |

### Prompt

```text
[Exact prompt]
```

### Response

```text
[Complete, unedited assistant response]
```

### My evaluation

[Your evaluation in at least 20 words]
````
