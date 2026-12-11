# Site scope

Keep this a static single-page notebook using the public alias and documented repository work.
Keep language keys in sync. Use semantic HTML and plain JS. Use the calculator exclusively for example data and never transmit its input.
Serve with `python3 -m http.server 8765` from this directory. Verify section links, preserved hash when changing language, 360px layout, keyboard skip, correct average and invalid-input feedback. Keep the deployable files under 100 KB.

## Conventions

Use semantic markup and update all three locale objects together.

## Acceptance criteria

Keep the active anchor when switching languages and reject scores outside 0–100. Verify keyboard and mobile layout with browser checks.
