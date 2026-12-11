# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| Field | Value |
| --- | --- |
| Assistant | OpenAI Codex |
| Model | GPT-6 (exact build not displayed) |
| Plan | Account plan unconfirmed. No purchase made for this project. |
| Stack | HTML, CSS, JavaScript, Python test server |
| Languages | Kazakh, Russian, English |
| Hosting | Free InfinityFree subdomain planned |

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

A personal field notebook for GitHub user Osssaaa. Classmates and reviewers can find two documented programming exercises and use a small grade-summary demonstration with sample data. A public visitor can switch languages and reach the public repository. Scope is one static page, with free HTTPS hosting as the delivery target. Risks include an unavailable hosting account, stale links and inaccurate translations. Accounts, analytics, real grades, and collecting messages are outside scope.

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
| CP2 Design | — | — | — | Planned |
| CP3 Prototype | — | — | — | Planned |
| CP4 Quality | — | — | — | Planned |
| CP5 Launch | — | — | — | Planned |

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Profile and navigation | planned | planned | planned | Original copy using account Osssaaa | No external text copied |
| Grade summary entry | planned | planned | planned | Public se-practice/week-01 | Description and source link |
| Booking entry | planned | planned | planned | Public se-practice/week-08 | Description and source link |
| Sample demo | planned | planned | planned | Original web implementation, inspired by Week 01 | Synthetic sample input |
| Decorative orbital graphic | n/a | n/a | n/a | Original CSS | No external assets |
| Repository link | planned | planned | planned | Public se-practice repository | Public URL only |

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Public GitHub alias | public | Already visible on the repository |
| Student ID, legal name and group | omitted | Unnecessary for a public page |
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

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
