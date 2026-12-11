import { describe, it, expect } from "vitest";
import { canBook, Booking } from "../src/booking";

// Fixture: room A is booked 09:00–10:00 and 13:00–14:00; room B is booked 09:00–11:00.
function fixture(): Booking[] {
  return [
    { room: "A", start: 540, end: 600 },
    { room: "A", start: 780, end: 840 },
    { room: "B", start: 540, end: 660 },
  ];
}

describe("canBook — Week 07 suite", () => {
  it("T01 free slot in an empty schedule is available", () => {
    expect(canBook([], { room: "A", start: 600, end: 660 })).toBe(true);
  });

  it("T02 free slot between existing bookings is available", () => {
    expect(canBook(fixture(), { room: "A", start: 660, end: 720 })).toBe(true);
  });

  it("T03 exact duplicate of an existing booking is refused", () => {
    expect(canBook(fixture(), { room: "A", start: 540, end: 600 })).toBe(false);
  });

  it("T04 partial overlap at the start is refused", () => {
    expect(canBook(fixture(), { room: "A", start: 510, end: 570 })).toBe(false);
  });

  it("T05 partial overlap at the end is refused", () => {
    expect(canBook(fixture(), { room: "A", start: 570, end: 630 })).toBe(false);
  });

  it("T06 request fully inside an existing booking is refused", () => {
    expect(canBook(fixture(), { room: "A", start: 550, end: 590 })).toBe(false);
  });

  it("T07 request fully containing an existing booking is refused", () => {
    expect(canBook(fixture(), { room: "A", start: 500, end: 700 })).toBe(false);
  });

  it("T08 same time in a different room is available", () => {
    expect(canBook(fixture(), { room: "C", start: 540, end: 600 })).toBe(true);
  });

  it("T09 start equal to end is invalid", () => {
    expect(canBook(fixture(), { room: "A", start: 700, end: 700 })).toBe(false);
  });

  it("T10 start after end is invalid", () => {
    expect(canBook(fixture(), { room: "A", start: 720, end: 660 })).toBe(false);
  });

  it("T11 request starting before opening is refused", () => {
    expect(canBook(fixture(), { room: "A", start: 450, end: 510 })).toBe(false);
  });

  it("T12 request ending after closing is refused", () => {
    expect(canBook(fixture(), { room: "A", start: 1290, end: 1350 })).toBe(false);
  });

  it("T13 full opening-hours slot in an empty room is available", () => {
    expect(canBook(fixture(), { room: "C", start: 480, end: 1320 })).toBe(true);
  });

  it("T14 asking twice gives the same answer", () => {
    const bookings = fixture();
    const req = { room: "A", start: 900, end: 960 };
    expect(canBook(bookings, req)).toBe(true);
    expect(canBook(bookings, req)).toBe(true);
  });
});

describe("canBook — Week 08 regression tests", () => {
  it("BUG-A touching endpoints are not a conflict (10:00–11:00 after 09:00–10:00)", () => {
    // AC4: room A is booked 540–600; a request starting exactly at 600 only touches it.
    expect(canBook(fixture(), { room: "A", start: 600, end: 660 })).toBe(true);
  });

  it("BUG-B canBook does not change the bookings array (available request 660–720)", () => {
    // AC6: 660–720 touches nothing in room A (540–600, 780–840), so BUG-A cannot hide this result.
    // (A first draft used 720–780, which touches 780–840 and failed for the wrong reason.)
    const bookings = fixture();
    const copy = structuredClone(bookings);
    expect(canBook(bookings, { room: "A", start: 660, end: 720 })).toBe(true);
    expect(bookings).toEqual(copy);
  });
});
