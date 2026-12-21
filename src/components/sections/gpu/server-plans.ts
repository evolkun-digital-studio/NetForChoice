// Sample pricing for the pitch build. Values are illustrative only.
export type Plan = { name: string; cpu: number; ram: number; hourly: number; monthly: number };
const plans = (rows: [string, number, number, number, number][]): Plan[] =>
  rows.map(([name, cpu, ram, hourly, monthly]) => ({ name, cpu, ram, hourly, monthly }));
export const PLAN_CATEGORIES = {
  General: plans([
    ["GP-Small", 2, 4, 0.874, 640],
    ["GP-Medium", 4, 8, 1.749, 1280],
    ["GP-Large", 6, 16, 3.169, 2320],
    ["GP-X-Large", 8, 32, 5.683, 4160],
    ["GP-2X-Large", 12, 64, 12.35, 9040],
    ["GP-4X-Large", 24, 96, 18.689, 13680],
    ["GP-8X-Large", 32, 128, 27.978, 20480],
    ["GP-Ultra", 48, 192, 43.934, 32160],
  ]),
  "CPU Optimized": plans([
    ["Compute Starter", 2, 4, 0.874, 640],
    ["Compute Basic", 4, 8, 1.749, 1280],
    ["Compute Pro", 8, 32, 5.683, 4160],
    ["Compute Max", 16, 64, 13.552, 9920],
    ["Compute Ultra", 32, 96, 20, 14640],
    ["Compute Titan", 48, 128, 30.82, 22560],
  ]),
  "Memory Optimized": plans([
    ["Memory Starter", 1, 8, 1.257, 920],
    ["Memory Basic", 2, 16, 2.24, 1640],
    ["Memory Pro", 4, 32, 4.481, 3280],
    ["Memory Max", 8, 64, 8.962, 6560],
    ["Memory Titan", 16, 128, 17.923, 13120],
  ]),
};
export const OS_FAMILIES = {
  Linux: [
    { name: "Rocky Linux", glyph: "R", versions: ["8.8", "9.2", "9.3"] },
    { name: "CentOS", glyph: "C", versions: ["7", "8-Stream", "9-Stream"] },
    { name: "Ubuntu", glyph: "U", versions: ["20.04 LTS", "22.04 LTS", "24.04 LTS"] },
    { name: "AlmaLinux", glyph: "A", versions: ["8.9", "9.3"] },
  ],
  Windows: [
    {
      name: "Windows Server",
      glyph: "W",
      versions: ["2019 Standard", "2022 Standard", "2022 Datacenter"],
    },
  ],
};
export function customPlan(cpu: number, ram: number): Plan {
  const hourly = Math.max(0, cpu) * 0.2 + Math.max(0, ram) * 0.109;
  return { name: "Custom Plan", cpu, ram, hourly, monthly: hourly * 730 };
}
export function planCost(plan: Plan, quantity: number) {
  const original = plan.monthly * quantity;
  const discount = original * 0.15;
  return { original, discount, total: original - discount, hourly: plan.hourly * quantity * 0.85 };
}
export const currency = (value: number) =>
  `₹${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
