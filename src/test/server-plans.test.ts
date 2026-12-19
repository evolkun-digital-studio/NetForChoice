import { describe, expect, it } from "vitest";
import { customPlan, PLAN_CATEGORIES, planCost } from "@/components/sections/gpu/server-plans";

describe("Cloud compute prices", () => {
  it.each([
    ["GP-Small", 2, 4, .874, 640], ["GP-Medium", 4, 8, 1.749, 1280],
    ["GP-Large", 6, 16, 3.169, 2320], ["GP-X-Large", 8, 32, 5.683, 4160],
  ])("keeps the screenshot values for %s", (name, cpu, ram, hourly, monthly) => {
    expect(PLAN_CATEGORIES.General.find(p => p.name === name)).toEqual({ name, cpu, ram, hourly, monthly });
  });
  it("applies the shown 15% launch discount to two GP-Small instances", () => {
    const plan = PLAN_CATEGORIES.General.find(p => p.name === "GP-Small");
    if (!plan) throw new Error("GP-Small must exist in the catalog");
    expect(planCost(plan, 2)).toEqual({ original: 1280, discount: 192, total: 1088, hourly: .874 * 2 * .85 });
  });
  it("uses the original site's CPU and memory rates for custom plans", () => {
    const plan = customPlan(2, 4);
    expect(plan.hourly).toBeCloseTo(.836);
    expect(plan.monthly).toBeCloseTo(610.28);
  });
});