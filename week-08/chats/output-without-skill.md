Two independent defects explain the failures. The overlap check uses inclusive comparisons, so it rejects intervals that touch at an endpoint. The availability check also appends successful requests to the input array, which violates AC5.

Use strict overlap comparisons and remove the append. Keep the AC1–AC3 checks in place.

```js
for (const booking of bookings) {
  if (start < booking.end && end > booking.start) return false;
}
return true;
```

With `now=540` and a requested interval of `[660, 720)`, add these regression cases. In each case, assert that the bookings array still matches its pre-call contents.

| Existing booking | Expected availability |
|---|---|
| `[600, 660)` | `true` |
| `[600, 630)` | `true` |
| `[720, 750)` | `true` |
| `[600, 661)` | `false` |

The excerpt establishes the availability logic defects. AC6 requires a separate UI check. No files edited.
