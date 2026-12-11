# Purpose

Smart Campus checks whether a fictional room and time interval can be booked.

## Architecture

- `src/booking.ts` exports the Booking type and pure `canBook` rule.
- `tests/booking.test.ts` checks the original rules. Regression tests live in `tests/`.
- `package-lock.json` pins the toolchain. `tsconfig.json` configures strict type checking.

## Setup

Use Node.js 24 and npm. From this project directory run
`npm ci --cache /workspace/scratch/sis05-npm --no-audit --no-fund`.

## Safe commands

- Test: `npm test`.
- Type check: `./node_modules/.bin/tsc --noEmit`.
- Run the library through its test harness: `npm test -- -t T01`.

The library uses a no-emit TypeScript check and has no lint or distribution build script.

## Coding conventions

Use strict TypeScript. Keep the decision pure and preserve open interval boundaries.
Validate untrusted request input before evaluating overlaps.

## Test expectations

Run the full test suite and strict type check before handing off changes. Keep
evidence of failure before a fix and success after it for new bug regressions.
Human approval is required before merge.

## Forbidden actions

- Never commit secrets.
- Never deploy to production.
- Never run destructive commands.
- Never change dependencies without human review.
