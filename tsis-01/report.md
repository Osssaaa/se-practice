# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Nurtaev Ospanali
**Group:**
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| Field | Value |
| --- | --- |
| Vibe-coding platform and plan | OpenAI Codex, account plan unconfirmed |
| Assistant (tool) | OpenAI Codex |
| Exact model | GPT-6 (exact build not displayed) |
| Plan | Account plan unconfirmed. No purchase made for this project. |
| Stack | HTML, CSS, JavaScript, Python test server |
| Languages | Kazakh, Russian, English |
| Hosting | Free InfinityFree subdomain planned |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| Topic | Baseline |
| --- | --- |
| Target audience | Classmates, course reviewers and public GitHub visitors |
| User goals | Find project sources, read in a familiar language and try the sample calculator |
| Scope | Static personal notebook with two public exercises |
| Constraints | Kazakh, Russian, English and free HTTPS |
| Risks | Hosting account access and untranslated content |
| Exclusions | Real grades, collection of messages, accounts and analytics |

### 2.2 Requirements

| ID | Functional requirement |
| --- | --- |
| FR-01 | Read the public profile and purpose. |
| FR-02 | Find two work entries tied to the public repository. |
| FR-03 | Jump to work and the demo using anchor navigation. |
| FR-04 | Switch between kk, ru and en without losing the section. |
| FR-05 | Update document language, title and description. |
| FR-06 | Summarise comma-separated sample scores from 0 to 100. |
| FR-07 | Show a localised error for invalid or empty input. |
| FR-08 | Reach public source through descriptive links. |

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | No horizontal overflow at 360 and 1366 CSS px. |
| NFR-02 | Usability | Active language is identified and stays active after reload. |
| NFR-03 | Accessibility | Keyboard skip link, labelled field, visible focus and announced outcome. |
| NFR-04 | Privacy | No sample input sent over the network or stored. |
| NFR-05 | Security | No secrets in web root. Release and assets use HTTPS. |
| NFR-06 | Performance | HTML, CSS and JS total below 100 KB uncompressed. |
| NFR-07 | Maintainability | All required translation keys checked across the three locales. |

### 2.3 User stories and acceptance criteria

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a reviewer I want identifiable project entries so that I can inspect the work. |
| US-02 | As a Kazakh visitor I want my language at the current section so that I can continue reading. |
| US-03 | As a phone user I want content to fit so that I can read while scrolling. |
| US-04 | As a visitor I want to try an example so that I can see how an exercise works. |
| US-05 | As a learner I want a useful error so that I can correct a malformed value. |
| US-06 | As a keyboard user I want to skip repeated navigation so that I can reach content quickly. |

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | Home is loaded | Work is selected | Both work entries and their source links are visible |
| AC-02 | US-02 | Demo section is open | Қазақша is selected | Hash stays intact and root language becomes kk |
| AC-03 | US-03 | Viewport is 360px wide | Home is viewed | Nothing spills horizontally |
| AC-04 | US-04 | Demo input is 25, 75, 100 | Calculate is pressed | Count 3 and mean 66.67 are displayed in English |
| AC-05 | US-05 | Input includes 101 | Calculate is pressed | Localised invalid-input message replaces the prior result |
| AC-06 | US-06 | Fresh page load | Tab then Enter | Skip link targets main content |

### 2.4 Backlog

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Profile, work links and section layout | US-01, US-03 | must | 1 | Planned |
| Sample calculator | US-04, US-05 | must | 1 | Planned |
| Translations and keyboard pass | US-02, US-06 | must | 2 | Planned |
| Test and deploy at free HTTPS origin | NFR-01–07 | must | 2 | Planned |

### 2.5 Checkpoints

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 1ffdfc1 | — | Defined scope and privacy |
| CP2 Design | 2026-12-11 | 805f751 | — | Designed navigation, layouts and UML |
| CP3 Prototype | 2026-12-11 | 25f95cb | — | Pushed first static site |
| CP4 Quality | 2026-12-11 | 4621607 | — | Verified locale, form, layout and keyboard; incorporated agent review |
| CP5 Launch | 2026-12-11 UTC | e0b7e02 | — | Prepared single-file build and reviewed owner screenshots after upload |

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Profile and navigation | yes | yes | yes | Original copy using account Osssaaa | No external text copied |
| Grade summary entry | yes | yes | yes | Public se-practice/week-01 | Description and source link |
| Booking entry | yes | yes | yes | Public se-practice/week-08 | Description and source link |
| Sample demo | yes | yes | yes | Original web implementation, inspired by Week 01 | Synthetic sample input |
| Decorative orbital graphic | n/a | n/a | n/a | Original CSS | No external assets |
| Repository link | yes | yes | yes | Public se-practice repository | Public URL only |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Public GitHub alias | public | Already visible on the repository |
| Name | public | Approved by the account holder during CP4 |
| Student ID and group | omitted | Unnecessary for a public page |
| Address, private contact, grades and documents | omitted | No need to publish |
| Third-party identity or photographs | omitted | No permissions needed |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Real grades entered into a demo | Label it for sample input, calculate locally and store no scores |
| Copyright | Unlicensed images or fonts | Use original CSS decoration and system fonts |
| False claims | Invented background or achievements | Describe only visible repository content |
| Bias in generated text | Translation adds assumptions or changes intent | Compare meaning against the baseline and request owner review |
| Account security | Hosting credentials leak into Git | Use provider sign-in and deploy only site runtime files |

### 3.4 Contact method

The public repository link provides an entry point to the GitHub account. The website collects no contact details and makes no promise of a response.

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/
├── #main — profile notebook
├── #work — grade summary and room booking
├── #lab — synthetic scoring demo
└── footer — repository
```

| Wireframe | File in design/ |
| --- | --- |
| Desktop | [wireframe-desktop.puml](design/wireframe-desktop.puml) |
| Mobile | [wireframe-mobile.puml](design/wireframe-mobile.puml) |

### 4.2 Diagrams

| Diagram | Kind | File in design/ |
| --- | --- | --- |
| Behaviour | sequence | [language-sequence.puml](design/language-sequence.puml) |
| Structure | component | [components.puml](design/components.puml) |

### 4.3 Architecture

| Area | Design |
| --- | --- |
| Page or component structure | One static document with semantic landmarks and two work entries |
| Navigation | Anchor links and stable IDs |
| Language switching | One keyed dictionary drives visible labels, responses and metadata |
| Storage | Store only the selected locale in browser storage, with an in-memory fallback |

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | One document with same-section locale updates | Separate localized pages | Less markup duplication, requires JS for language changes |
| 2 | Client-side sample calculator | Remote form endpoint | No data transmission and simple hosting, no server-side processing |

### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | Original layout, CSS graphic, system font stack | — |

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

First usable output, committed unchanged: `25f95cb`. CP3 introduced the working page, three dictionaries, calculator and responsive CSS in one AI-generated output. The opening of the initial request, quoted verbatim:

```text
TSIS #01 - VIBE-CODED PERSONAL WEBSITE (8 points, end-term)

Build and publish your own personal website through a documented vibe-coding workflow:
requirements, design, coding, testing, review and launch as one traceable process.
Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.
A website without verifiable engineering evidence is incomplete. The report is Markdown in
your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.
```

The remaining constraints are recorded in CP1 and the attached handout. The full unedited original exchange has yet to be archived.

### 5.2 Clean-up of the generated code

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Checked the four runtime files and linked assets. No extra runtime files. |
| Placeholder text | Reviewed the page, labels and translations. The input uses synthetic samples only. |
| Fabricated claims | Matched project descriptions to week-01 and week-08. Personal heading uses the owner-approved name. |
| Exposed secrets | Reviewed runtime sources and form behavior. Neither scores nor credentials appear in storage. |
| Unnecessary packages | Runtime uses browser APIs and system fonts only. |

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Work | navigation | Жобалар | Проекты | Work |
| Score lab | navigation | Ұпай зертханасы | Лаборатория баллов | Score Lab |
| Skip | navigation | Мазмұнға өту | Перейти к содержанию | Skip to content |
| Calculate | button | Орташа мәнді есептеу | Рассчитать среднее | Calculate mean |
| Invalid | validation | 0 мен 100 арасындағы сандарды үтірмен бөліп енгізіңіз. | Введите числа от 0 до 100 через запятую. | Enter comma-separated numbers between 0 and 100. |
| Page title | metadata | Жұмыс дәптері · Osssaaa | Рабочие заметки · Osssaaa | Field Notes · Osssaaa |
| Booking | content | Бөлме брондау | Бронирование аудиторий | Room booking |
| Score summary | content | Ұпайлар қорытындысы | Сводка баллов | Grade summary |

### 6.2 Review and encoding

| Area | Evidence |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Codex compared meaning, dictionary keys and browser output. Owner review pending. |
| How the switch keeps the visitor on the same page | Applies dictionary in place and leaves URL and hash intact. |
| lang attribute per language | Sets document lang to kk, ru or en. |
| UTF-8 and Kazakh letters checked on the deployed site | Local UTF-8 confirmed. Deployed check pending. |

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-02, FR-03, FR-08 | T-02, T-03 | PASS |
| AC-02 | FR-04, FR-05, NFR-02 | T-04, T-05, T-06 | PASS |
| AC-03 | NFR-01 | T-11 | PASS |
| AC-04 | FR-06 | T-07, T-10 | PASS |
| AC-05 | FR-07 | T-08, T-09 | PASS |
| AC-06 | NFR-03 | T-01, T-15 | PASS |

### 7.2 Executed tests

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | accessibility | Tab then Enter from fresh load | Main receives keyboard focus | Main receives keyboard focus | PASS | Local Chromium |
| T-02 | navigation | Follow Work anchor | Work fragment and two entries | Work fragment and two entries | PASS | Local Chromium |
| T-03 | links | Inspect source destinations | Three unique HTTPS GitHub links for se-practice | Three unique HTTPS GitHub links for se-practice | PASS | Local Chromium |
| T-04 | language switching | Select Kazakh within Lab | Same fragment, kk language and Kazakh title | Same fragment, kk language and Kazakh title | PASS | Local Chromium |
| T-05 | language switching | Reload Kazakh page | Kazakh selection survives reload | Kazakh selection survives reload | PASS | Local Chromium |
| T-06 | language switching | Select Russian | Russian title, language and form label | Russian title, language and form label | PASS | Local Chromium |
| T-07 | forms | Submit default sample | Values: 3 · Mean: 66.67 | Values: 3 · Mean: 66.67 | PASS | Local Chromium |
| T-08 | error handling | Submit 101 | English validation error and aria-invalid | English validation error and aria-invalid | PASS | Local Chromium |
| T-09 | accessibility | Switch language with visible error | Kazakh error in status element | Kazakh error in status element | PASS | Local Chromium |
| T-10 | forms | Correct error with boundary values | Kazakh result 50 and invalid flag cleared | Kazakh result 50 and invalid flag cleared | PASS | Local Chromium |
| T-11 | responsive layout | Render all locales at 360px | No horizontal overflow in any locale | No horizontal overflow in any locale | PASS | Local Chromium |
| T-12 | browser compatibility | Exercise rendering, language and demo in Chromium | No uncaught exceptions | No uncaught exceptions | PASS | Local Chromium |
| T-13 | maintainability | Compare locale keys and runtime size | All translation keys equal and runtime below 100 KB | All translation keys equal and runtime below 100 KB | PASS | Local Chromium |
| T-15 | accessibility | Compare mobile control order with DOM | Controls follow visual reading order | Controls follow visual reading order | PASS | Local Chromium |
| T-14 | browser compatibility | Inspect the rendered home page | Dark theme stylesheet applies | Dark theme stylesheet applies | PASS | Local Chromium |
| T-16 | deployed-site | Inspect the owner’s screenshot of the initial upload | Dark theme and orange orbit | Browser default styling and no orbit | FAIL | Initial hosted desktop |
| T-17 | deployed-site | Inspect the follow-up screenshots | Theme and three language versions render | Dark theme and orbit render, and Kazakh, Russian and English content is visible across the captures | PASS | Owner-provided hosted desktop screenshots |
| T-18 | deployed-site | Inspect the English sample calculator result | Values: 3 · Mean: 66.67 | Values: 3 · Mean: 66.67 | PASS | Owner-provided hosted desktop screenshot |

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| Playwright / Chromium 156 | Functional, viewport, locale and accessibility regression checks | 15 passed locally |

```text
T-07 PASS: Values: 3 · Mean: 66.67
T-11 PASS: No horizontal overflow in any locale
```

See [unfiltered browser results](evidence/browser-results.json), [desktop capture](evidence/desktop-en.png) and [mobile capture](evidence/mobile-kk.png). Run `python3 tests/browser_checks.py`. A separate hosted run uses the same behaviour checks with an HTTPS URL. The hosted observations T-16–T-18 come from the owner’s screenshots.

### 7.4 Manual user test

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Independent human tester pending | No session completed | No observation recorded | No user-test changes claimed |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Public URL recorded | Owner’s screenshots show the domain. The cloud proxy denied direct verification of the TLS connection. |
| Input validation | Implemented | T-07–T-10; bounds and decimal syntax, status feedback |
| Secret handling | No site credentials | Static assets, no requests from form, CSP blocks submission |
| Authentication | none | Only public content |
| Graceful failure | Implemented | Storage exceptions fall back to current-session locale; readable English without scripts |
| Backup of source files | Git | Branch commits track runtime, report and tests |

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How I gave it |
| --- | --- |
| Requirements | CP1 report FR, NFR and acceptance criteria |
| Repository map | Project paths in report, UML and AGENTS.md |
| Constraints | Free static hosting, three languages, minimal publication |
| Relevant files | CP3 site runtime and exact report sections |

### 8.2 The agentic review

```text
Review CP3 prototype at /workspace/se-practice/tsis-01/site against report §§2–4 requirements, privacy/security, accessibility, maintainability. Read only. Return actionable suggestions and source evidence, including any optional design trade-offs. This exact prompt and complete response will be recorded.
```

### 8.3 Suggestions and decisions

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Align visual and keyboard order | accepted | Mobile layout should match DOM sequence | T-15 and index.html nav order |
| 2 | Start accessible labels with visible text | accepted | Short visible names remain usable with speech input | Language button labels in index.html |
| 3 | Always apply dictionary on boot | accepted | English HTML remains available without JS and the dictionary owns the JS-rendered version | app.js boot and T-05 |
| 4 | CSP through response header where supported | corrected | Use a portable meta policy with only directives supported by meta until host header capabilities are known | index.html CSP and T-07 |
| 5 | Separate pages to localize the no-JS experience | rejected | Preserving the section with one set of markup has priority for this release | T-04 and sequence UML |

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| Field | Value |
| --- | --- |
| Public URL (https://…) | https://osa.42web.io/ |
| Final commit | e0b7e02 — source used to generate the single-file release |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 UTC (2026-12-12 in Almaty) |
| Hosting limitations | SSL and file deployment depend on access to InfinityFree panel. |
| Known limitations | Owner screenshots document desktop rendering. Hosted mobile, destination links, invalid input and independent TLS verification remain outstanding. |

### 9.2 Checks on the deployed site

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Kazakh, Russian and English are visible across the owner’s captures. |
| Every navigation path | Pending | The screenshots show links. Their destinations were tested only in the local run. |
| Every asset (images, fonts, styles) | PASS | The follow-up desktop capture shows the dark theme, CSS orbit and typography. The build uses system fonts and no images. |
| Every form | PASS | The only form produces 66.67 for 25, 75, 100 in the hosted English view. Invalid input was checked locally. |
| Mobile layout | Pending | Local 360px layout checked |

An optional single-file build was prepared from the same four runtime sources. It embeds the CSS and scripts using CSP hashes and was checked in local Chromium. [Local log](evidence/single-file-local.txt) and language screenshots [kk](evidence/lang-kk.png), [ru](evidence/lang-ru.png), [en](evidence/lang-en.png) document the result. These captures are local. The owner’s follow-up screenshots show the restored desktop styling and a working sample calculation. [Hosted observations](evidence/hosted-observations.md) record the limits of that evidence.

### 9.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| E1 | no real screenshot evidence/launch-desktop or launch-mobile.png |
| A1 | 1 complete exchanges, 6 needed (phase, tool, date, context, a prompt of 10+ words, the response of 30+ words, an evaluation of 20+ words); no complete exchange for: planning, implementation, testing, debugging, refactoring |
| L1 | section 1 needs: the plan must be free, and say so |
| L14 | section 9.2: PASS or FAIL for every navigation, mobile |
| L15 | section 10: 17 words, the task asks for 400-600 |

## 10. Reflection

The assignment asks the student to write 400–600 words independently. This section awaits the student's reflection.

