import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const GUIA = path.resolve(__dirname, "..", "app", "guia");

describe("hub de guías", () => {
  it("enlaza todas las guías: una guía fuera del hub queda huérfana y Google no la rastrea", () => {
    const hub = readFileSync(path.join(GUIA, "page.tsx"), "utf8");
    const estaticas = readdirSync(GUIA, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("["))
      .map((d) => d.name);

    expect(estaticas.filter((slug) => !hub.includes(`slug: "${slug}"`))).toEqual([]);
    expect(hub).toContain("...guiasAds.map");
  });
});
