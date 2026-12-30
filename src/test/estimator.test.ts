import { describe, expect, it } from "vitest";
import { estimate } from "@/lib/estimator";

describe("construction cost estimate", () => {
  it("prices a 1000 sq ft, single-floor, standard house from the configured rates", () => {
    const e = estimate({ bhk: 2, city: "Chennai", area: 1000, floors: 1, quality: "standard" });
    expect(e.total).toBe(2_000_000);
    expect(e.materialCost).toBe(1_240_000);
    expect(e.labourCost).toBe(560_000);
    const qty = Object.fromEntries(e.lines.map((l) => [l.id, l.quantity]));
    expect(qty).toEqual({ cement: 400, steel: 4000, sand: 1800, bricks: 8000, "blue-metal": 1350, tiles: 1300 });
  });

  it("adds 2% for each floor above the first", () => {
    const e = estimate({ bhk: 3, city: "", area: 1500, floors: 3, quality: "basic" });
    expect(e.total).toBe(Math.round(1500 * 1600 * 1.04));
  });

  it("reports how far the estimate is over the user's budget", () => {
    const e = estimate({ bhk: 2, city: "", area: 1000, floors: 1, quality: "premium", budget: 2_000_000 });
    expect(e.overBudgetBy).toBe(600_000);
  });
});
