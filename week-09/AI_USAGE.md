# AI Usage Disclosure — Week 09

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| OpenAI Codex | not displayed | Part 2 — model replies in three fresh sessions without shared history | The coordinating assistant saved the replies in calls/ |
| OpenAI Codex | not displayed | Schema, checks, permissions analysis and report draft | tool/, evidence/, lab-report.md, submission.yml and AI_USAGE.md |

The definition was written by Codex. The first official run showed that the
schema accepted an extra argument in S05. Codex added top-level
`additionalProperties: false` and reran the checker. The replies are preserved
as returned, and the terminal output comes from the real checker. The
permission judgments and conclusion are also AI-authored. Student
understanding and approval have not been independently verified.

Signed: OpenAI Codex (preparer only)
Date: 2026-12-12
