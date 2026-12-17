import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { STATES } from "@/data/states";
import { filterZips, paginate, PAGE_SIZE, STATES_WITHOUT_DATA, type ZipRow } from "@/data/zips";

const dataDir = join(process.cwd(), "public/data");
const load = (abbr: string) => JSON.parse(readFileSync(join(dataDir, `${abbr}.json`), "utf-8")) as ZipRow[];

describe("GeoNames ZIP data", () => {
  it("has a data file for every state page except the ones GeoNames' US file lacks", () => {
    const missing = STATES.filter((s) => !existsSync(join(dataDir, `${s.abbr}.json`))).map((s) => s.abbr);
    expect(missing.sort()).toEqual([...STATES_WITHOUT_DATA].sort());
  });

  it("stores only city, zip, county, lat and lng", () => {
    for (const row of load("TX")) {
      expect(Object.keys(row).sort()).toEqual(["city", "county", "lat", "lng", "zip"]);
      expect(row.zip).toMatch(/^\d{5}$/);
    }
  });

  it("shows 50 entries per page", () => {
    const rows = load("TX");
    expect(PAGE_SIZE).toBe(50);
    expect(paginate(rows, 1).rows).toHaveLength(50);
    expect(paginate(rows, 2).start).toBe(50);
    expect(paginate(rows, 9999).current).toBe(Math.ceil(rows.length / 50));
  });

  it("searches by city, ZIP and county", () => {
    const rows = load("TX");
    expect(filterZips(rows, "75001").map((r) => r.city)).toEqual(["Addison"]);
    expect(filterZips(rows, "addison").some((r) => r.zip === "75001")).toBe(true);
    expect(filterZips(rows, "zzzz")).toHaveLength(0);
  });
});
