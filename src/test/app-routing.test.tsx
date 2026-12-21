// @vitest-environment node
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
const routes = [
  "/",
  "/ai-gpu-server",
  "/edge-datacenters",
  "/login",
  "/dashboard",
  "/services/data-migration",
  "/services/managed-services",
  "/services/network-operations",
  "/services/remote-hands",
  "/services/security-audits",
  "/services/server-monitoring",
  "/services/soc-as-a-service",
  "/solutions/cloud-migration",
  "/solutions/cyber-security",
];
describe("App routing", () => {
  it.each(routes)("defines a page and metadata for %s", (url) => {
    const file = resolve("app", "." + url, "page.tsx");
    expect(existsSync(file)).toBe(true);
    const source = readFileSync(file, "utf8");
    expect(source).toMatch(/export default function/);
    expect(source).toMatch(/export const metadata: Metadata/);
  });
  it("defines POST /api/chat and error boundaries", () => {
    expect(readFileSync("app/api/chat/route.ts", "utf8")).toMatch(/export async function POST/);
    for (const file of ["layout", "not-found", "error", "global-error"])
      expect(existsSync(`app/${file}.tsx`)).toBe(true);
  });
});
