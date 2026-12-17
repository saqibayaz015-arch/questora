import { queryOptions } from "@tanstack/react-query";

/** A business or public place from OpenStreetMap (ODbL). Never a private person. */
export type Listing = { id: string; name: string; address: string; phone: string };
export type ListingGroup = { letter: string; items: Listing[] };

type OsmElement = { type: string; id: number; tags?: Record<string, string> };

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

/** One public Overpass server. They are free and often busy, so several are tried. */
type Endpoint = { url: string; method: "GET" | "POST" };
export const ENDPOINTS: Endpoint[] = [
  { url: "https://overpass-api.de/api/interpreter", method: "POST" },
  { url: "https://maps.mail.ru/osm/tools/overpass/api/interpreter", method: "GET" },
  { url: "https://overpass.private.coffee/api/interpreter", method: "POST" },
  { url: "https://overpass.kumi.systems/api/interpreter", method: "POST" },
];

export function buildQuery(lat: number, lng: number): string {
  const dLat = RADIUS_M / 111_320;
  const dLng = RADIUS_M / (111_320 * Math.cos((lat * Math.PI) / 180));
  const bbox = [lat - dLat, lng - dLng, lat + dLat, lng + dLng].map((n) => n.toFixed(5)).join(",");
  return `[out:json][timeout:25][bbox:${bbox}];(${KEYS.map((k) => `nwr[name][${k}];`).join("")});out center tags 1500;`;
}

function sleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) return reject(new Error("aborted"));
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new Error("aborted"));
    });
  });
}

async function askEndpoint(endpoint: Endpoint, query: string, signal: AbortSignal, doFetch: typeof fetch) {
  const body = new URLSearchParams({ data: query });
  const res =
    endpoint.method === "GET"
      ? await doFetch(`${endpoint.url}?${body.toString()}`, { signal })
      : await doFetch(endpoint.url, { method: "POST", body, signal });
  if (!res.ok) throw new Error(`Listings request failed (${res.status})`);
  // A busy server can answer 200 with an HTML error page, or JSON carrying an error remark.
  const json = (await res.json()) as { elements?: OsmElement[]; remark?: string };
  if (!Array.isArray(json.elements) || /error/i.test(json.remark ?? "")) throw new Error("Listings server error");
  return json.elements;
}

export type FetchOptions = {
  signal?: AbortSignal;
  fetch?: typeof fetch;
  /** Delay before each further server is also asked. */
  staggerMs?: number;
  /** Pause before asking every server again after all of them failed. */
  pauseMs?: number;
  /** Give up after this long. */
  deadlineMs?: number;
};

/**
 * Asks the servers one after another (a slow one keeps running while the next starts),
 * takes the first good answer, and keeps retrying until the deadline.
 */
export async function fetchListings(lat: number, lng: number, options: FetchOptions = {}): Promise<Listing[]> {
  const { staggerMs = 4000, pauseMs = 3000, deadlineMs = 100_000 } = options;
  const doFetch = options.fetch ?? fetch;
  const query = buildQuery(lat, lng);
  const started = Date.now();
  const outer = new AbortController();
  options.signal?.addEventListener("abort", () => outer.abort());
  const deadline = setTimeout(() => outer.abort(), deadlineMs);
  try {
    for (;;) {
      const round = new AbortController();
      const stopRound = () => round.abort();
      outer.signal.addEventListener("abort", stopRound);
      try {
        const elements = await Promise.any(
          ENDPOINTS.map(async (endpoint, i) => {
            if (i > 0) await sleep(i * staggerMs, round.signal);
            return askEndpoint(endpoint, query, round.signal, doFetch);
          }),
        );
        return toListings(elements);
      } catch {
        if (outer.signal.aborted || Date.now() - started + pauseMs > deadlineMs) {
          throw new Error("Listings could not be loaded");
        }
      } finally {
        round.abort();
        outer.signal.removeEventListener("abort", stopRound);
      }
      await sleep(pauseMs, outer.signal);
    }
  } finally {
    clearTimeout(deadline);
  }
}

export function listingsQuery(lat: number, lng: number) {
  return queryOptions({
    queryKey: ["listings", lat, lng],
    staleTime: Infinity,
    retry: false,
    queryFn: ({ signal }) => fetchListings(lat, lng, { signal }),
  });
}
