import { describe, expect, it } from "vitest";
import { estimateUniverseAge, expansionPosition, hubbleVelocity } from "../lib/physics";

describe("presentation physics", () => {
  it("calculates recession velocity from Hubble's law", () => {
    expect(hubbleVelocity(10, 70)).toBe(700);
    expect(hubbleVelocity(20, 70)).toBe(1400);
  });

  it("shows that greater Hubble constants give younger simplified age estimates", () => {
    expect(estimateUniverseAge(70)).toBe(14);
    expect(estimateUniverseAge(80)).toBeLessThan(estimateUniverseAge(70));
  });

  it("moves every galaxy away from the observer as space expands", () => {
    expect(expansionPosition(100, 50)).toBe(120);
    expect(expansionPosition(-100, 50)).toBe(-120);
  });
});
