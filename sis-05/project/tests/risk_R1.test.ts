import { expect, test } from "vitest";
import { canBook } from "../src/booking";

test("R1 rejects a non-finite start or end", () => {
  for (const invalid of [NaN, Infinity, -Infinity]) {
    expect.soft(canBook([], { room: "A", start: invalid, end: 660 })).toBe(false);
    expect.soft(canBook([], { room: "A", start: 600, end: invalid })).toBe(false);
  }
});
