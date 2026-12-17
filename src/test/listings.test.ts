import { describe, expect, it } from "vitest";
import { groupListings, toListings } from "@/data/listings";

describe("directory listings", () => {
  const listings = toListings([
    { type: "node", id: 1, tags: { name: "Zed Cafe", phone: "+1 334 000 0001;+1 334 000 0002" } },
    { type: "node", id: 2, tags: { name: "a plumber LLC", "addr:housenumber": "521", "addr:street": "Oliver Rd" } },
    { type: "node", id: 3, tags: { name: "360 Salon & Spa", "contact:phone": "3343567360" } },
    { type: "way", id: 4, tags: { name: "A Plumber LLC", "addr:housenumber": "521", "addr:street": "Oliver Rd" } },
    { type: "node", id: 5, tags: { amenity: "bench" } },
  ]);

  it("keeps only named places, without duplicates, with address and first phone", () => {
    expect(listings.map((l) => l.name)).toEqual(["360 Salon & Spa", "a plumber LLC", "Zed Cafe"]);
    expect(listings[1]?.address).toBe("521 Oliver Rd");
    expect(listings[2]?.phone).toBe("+1 334 000 0001");
    expect(listings[0]?.phone).toBe("3343567360");
  });

  it("groups under # first, then A to Z", () => {
    expect(groupListings(listings).map((g) => g.letter)).toEqual(["#", "A", "Z"]);
  });
});
