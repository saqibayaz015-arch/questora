import { queryOptions } from "@tanstack/react-query";

/** A business or public place from OpenStreetMap (ODbL). Never a private person. */
export type Listing = { id: string; name: string; address: string; phone: string };
export type ListingGroup = { letter: string; items: Listing[] };

type OsmElement = { type: string; id: number; tags?: Record<string, string> };

const ENDPOINT = "https://overpass-api.de/api/interpreter";
const RADIUS_M = 3000;
const KEYS = ["shop", "amenity", "office", "craft", "healthcare", "tourism"];

export function toListings(elements: OsmElement[]): Listing[] {
  const seen = new Set<string>();
  const out: Listing[] = [];
  for (const el of elements) {
    const tags = el.tags ?? {};
    const name = (tags["name"] ?? "").trim();
    if (!name) continue;
    const address = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ");
    const phone = (tags["phone"] ?? tags["contact:phone"] ?? "").split(";")[0]?.trim() ?? "";
    const key = `${name.toLowerCase()}|${address.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ id: `${el.type}/${el.id}`, name, address, phone });
  }
  return out.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
}

/** Groups listings under "#" (digits and symbols) and then A–Z, like a printed directory. */
export function groupListings(listings: Listing[]): ListingGroup[] {
  const groups = new Map<string, Listing[]>();
  for (const item of listings) {
    const first = item.name.charAt(0).toUpperCase();
    const letter = /[A-Z]/.test(first) ? first : "#";
    const bucket = groups.get(letter);
    if (bucket) bucket.push(item);
    else groups.set(letter, [item]);
  }
  return [...groups.entries()]
    .sort(([a], [b]) => (a === "#" ? -1 : b === "#" ? 1 : a.localeCompare(b)))
    .map(([letter, items]) => ({ letter, items }));
}

export function listingsQuery(lat: number, lng: number) {
  return queryOptions({
    queryKey: ["listings", lat, lng],
    staleTime: Infinity,
    retry: 1,
    queryFn: async ({ signal }): Promise<Listing[]> => {
      const around = `(around:${RADIUS_M},${lat},${lng})`;
      const query = `[out:json][timeout:40];(${KEYS.map((k) => `nwr${around}[name][${k}];`).join("")});out center tags 1500;`;
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: new URLSearchParams({ data: query }),
        signal,
      });
      if (!res.ok) throw new Error(`Listings request failed (${res.status})`);
      const json = (await res.json()) as { elements?: OsmElement[] };
      return toListings(json.elements ?? []);
    },
  });
}
