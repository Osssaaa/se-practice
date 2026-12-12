| Defect | Evidence | Root cause | Fix | Regression test |
|---|---|---|---|---|
| BUG-A · AC4 rejects a touching booking | With `now = 540`, an existing booking of `600–660`, and a request for `660–720`, the function returns `false`. AC4 expects `true`. | The overlap check uses `<=` and `>=`, so equality at an endpoint counts as overlap. | Use `start < b.end && end > b.start`. | With the same booking and request, expect `true`. With a request for `659–720`, expect `false`. |
| BUG-B · AC5 mutates the bookings array | With an existing booking of `600–630` and a request for `660–720`, the function returns `true` and appends `{ start: 660, end: 720 }`. | `bookings.push({ start, end })` mutates the caller’s array on the success path. | Remove the `push` from the availability check and keep `return true`. | Expect `true` and verify the original array still equals `[{ start: 600, end: 630 }]`. |

Both defects follow directly from the supplied excerpt. No code was edited.
