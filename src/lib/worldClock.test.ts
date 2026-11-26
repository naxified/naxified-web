import { describe, expect, it } from "vitest";
import { businessStatus, dayFraction, formatClock, formatHour, formatOffset, hoursOn, zoneClock, zoneOffset } from "./worldClock";

// Thursday 26 November 2026, 12:30 UTC (New York on winter time, Sydney on summer time)
const winter = new Date(Date.UTC(2026, 10, 26, 12, 30));
// Wednesday 1 July 2026, 12:30 UTC (New York on summer time)
const summer = new Date(Date.UTC(2026, 6, 1, 12, 30));
const NINE_TO_FIVE = { open: 9, close: 17 };

describe("zoneClock", () => {
  it("reads the wall clock in each zone", () => {
    expect(zoneClock("Asia/Dhaka", winter)).toEqual({ hour: 18, minute: 30, weekday: 4 });
    expect(zoneClock("America/New_York", winter)).toEqual({ hour: 7, minute: 30, weekday: 4 });
    expect(zoneClock("Australia/Sydney", winter)).toEqual({ hour: 23, minute: 30, weekday: 4 });
  });
  it("moves with summer time", () => {
    expect(zoneClock("America/New_York", summer).hour).toBe(8);
  });
  it("gives midnight as 0, not 24", () => {
    expect(zoneClock("UTC", new Date(Date.UTC(2026, 0, 1, 0, 5))).hour).toBe(0);
  });
});

describe("zoneOffset", () => {
  it("gives minutes ahead of UTC", () => {
    expect(zoneOffset("Asia/Dhaka", winter)).toBe(360);
    expect(zoneOffset("America/New_York", winter)).toBe(-300);
    expect(zoneOffset("America/New_York", summer)).toBe(-240);
    expect(zoneOffset("Europe/London", winter)).toBe(0);
    expect(zoneOffset("Australia/Sydney", winter)).toBe(660);
  });
});

describe("formatOffset", () => {
  it("writes offsets the usual way", () => {
    expect(formatOffset(360)).toBe("UTC+6");
    expect(formatOffset(-300)).toBe("UTC−5");
    expect(formatOffset(330)).toBe("UTC+5:30");
    expect(formatOffset(0)).toBe("UTC");
  });
});

describe("formatClock and formatHour", () => {
  it("reads a 12-hour face", () => {
    expect(formatClock({ hour: 0, minute: 5 })).toEqual({ time: "12:05", period: "am" });
    expect(formatClock({ hour: 9, minute: 42 })).toEqual({ time: "9:42", period: "am" });
    expect(formatClock({ hour: 12, minute: 0 })).toEqual({ time: "12:00", period: "pm" });
    expect(formatClock({ hour: 23, minute: 59 })).toEqual({ time: "11:59", period: "pm" });
    expect(formatHour(17)).toBe("5 pm");
    expect(formatHour(24)).toBe("12 am");
  });
});

describe("businessStatus", () => {
  it("is open from opening up to closing", () => {
    expect(businessStatus({ hour: 9, minute: 0, weekday: 2 }, NINE_TO_FIVE).state).toBe("open");
    expect(businessStatus({ hour: 16, minute: 59, weekday: 2 }, NINE_TO_FIVE)).toEqual({ state: "open", label: "Business hours, until 5 pm" });
    expect(businessStatus({ hour: 17, minute: 0, weekday: 2 }, NINE_TO_FIVE)).toEqual({ state: "closed", label: "After hours, opens 9 am" });
  });
  it("sends Friday evenings and weekends to Monday", () => {
    expect(businessStatus({ hour: 18, minute: 0, weekday: 5 }, NINE_TO_FIVE).label).toBe("After hours, back Monday");
    expect(businessStatus({ hour: 11, minute: 0, weekday: 6 }, NINE_TO_FIVE).state).toBe("weekend");
    expect(businessStatus({ hour: 11, minute: 0, weekday: 0 }, NINE_TO_FIVE).state).toBe("weekend");
  });
});

describe("hoursOn", () => {
  it("places a country's working day on the studio's clock", () => {
    // New York in winter is 11 hours behind Dhaka: 9 am there is 8 pm in the studio
    expect(hoursOn(-300, 360, NINE_TO_FIVE)).toEqual({ from: 20, length: 8 });
    // Sydney in summer is 5 hours ahead: 9 am there is 4 am in Dhaka
    expect(hoursOn(660, 360, NINE_TO_FIVE)).toEqual({ from: 4, length: 8 });
    // the same clock leaves the hours as they are
    expect(hoursOn(360, 360, NINE_TO_FIVE).from).toBe(9);
  });
});

describe("dayFraction", () => {
  it("measures the day from midnight", () => {
    expect(dayFraction({ hour: 0, minute: 0 })).toBe(0);
    expect(dayFraction({ hour: 12, minute: 0 })).toBe(0.5);
    expect(dayFraction({ hour: 18, minute: 0 })).toBe(0.75);
  });
});
