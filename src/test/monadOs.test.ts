import { describe, expect, it } from "vitest";
import { canBuyDirect, currentStep, deadlineLabel, offerLine, priceSentence, timeLeftLabel } from "@/data/monadOs";

const at = (iso: string) => new Date(iso);

describe("Monad OS price ladder", () => {
  it("shows the founding price through 31 December", () => {
    const now = at("2026-12-24T16:00:00Z");
    expect(currentStep(now).price).toBe(1500);
    expect(deadlineLabel(now)).toBe("31 December");
    expect(timeLeftLabel(now)).toBe("7 days left");
    expect(canBuyDirect(now)).toBe(true);
    expect(offerLine(now)).toBe("£1,500 when you join by 31 December. From 1 January it's £2,000.");
  });

  it("counts down on the last two days", () => {
    expect(timeLeftLabel(at("2026-12-30T12:00:00Z"))).toBe("Ends tomorrow");
    expect(timeLeftLabel(at("2026-12-31T23:30:00Z"))).toBe("Ends today");
    expect(currentStep(at("2026-12-31T23:59:00Z")).price).toBe(1500);
  });

  it("moves to £2,000 at midnight on 1 January and stops sending people to the £1,500 checkout", () => {
    const now = at("2027-01-01T00:00:30Z");
    expect(currentStep(now).price).toBe(2000);
    expect(deadlineLabel(now)).toBe("31 January");
    expect(canBuyDirect(now)).toBe(false);
    expect(priceSentence(now)).toBe("£2,000 when you join by 31 January, and you can start any week. From 1 February it's £2,500.");
  });

  it("settles at £2,500 from 1 February with no deadline", () => {
    const now = at("2027-02-01T09:00:00Z");
    expect(currentStep(now).price).toBe(2500);
    expect(deadlineLabel(now)).toBeNull();
    expect(timeLeftLabel(now)).toBeNull();
    expect(offerLine(now)).toBe("Monad OS, 30 days one to one with me, £2,500.");
  });
});
