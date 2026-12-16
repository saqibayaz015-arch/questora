import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { STATES } from "@/data/states";

const publicDir = join(process.cwd(), "public");

describe("state images", () => {
  it("has 54 states, each pointing at a real file in public/images/states", () => {
    expect(STATES).toHaveLength(54);
    for (const state of STATES) {
      expect(state.image).toBe(`/images/states/${state.slug}.jpg`);
      expect(existsSync(join(publicDir, state.image)), state.image).toBe(true);
    }
  });

  it("has no stray image files without a state", () => {
    const files = readdirSync(join(publicDir, "images/states")).sort();
    expect(files).toEqual(STATES.map((s) => `${s.slug}.jpg`).sort());
  });
});
