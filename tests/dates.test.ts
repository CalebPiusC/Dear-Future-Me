import { describe, test, expect } from "vitest";
import { DateEngine } from "../src/lib/dates";

describe("DateEngine", () => {
  test("convertToUtc with local date", async () => {
    const result = await DateEngine.convertToUtc("2027-06-22");
    expect(result.isoDate).toBe("2027-06-22");
    expect(result.timestamp).toBeGreaterThan(0);
  });

  test("convertToUtc with timezone", async () => {
    const result = await DateEngine.convertToUtc("2027-06-22", {
      timezone: "America/New_York",
    });
    expect(result.timezone).toBe("America/New_York");
  });

  test("convertToUtc rejects invalid date", async () => {
    await expect(DateEngine.convertToUtc("invalid")).rejects.toThrow("Invalid date string");
  });
});