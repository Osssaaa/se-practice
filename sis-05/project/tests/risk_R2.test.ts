import { expect, test } from "vitest";
import { canBook } from "../src/booking";

test("R2 rejects blank room identifiers", () => {
  for (const room of ["", "   ", "\t"]) {
    expect.soft(canBook([], { room, start: 600, end: 660 })).toBe(false);
  }
});
