import { queryOptions } from "@tanstack/react-query";

/** One row of public/data/{STATE}.json, generated from GeoNames (CC BY 4.0). */
export type ZipRow = { city: string; zip: string; county: string; lat: number; lng: number };

export const PAGE_SIZE = 50;

/** State pages whose abbreviation is not in the GeoNames US file, so no data file exists. */
export const STATES_WITHOUT_DATA = ["GU", "PR", "VI"];

export function zipsQuery(abbr: string) {
  return queryOptions({
    queryKey: ["zips", abbr],
    staleTime: Infinity,
    queryFn: async (): Promise<ZipRow[]> => {
      if (STATES_WITHOUT_DATA.includes(abbr)) return [];
      const res = await fetch(`/data/${abbr}.json`);
      if (!res.ok) throw new Error(`Could not load /data/${abbr}.json (${res.status})`);
      return (await res.json()) as ZipRow[];
    },
  });
}

export function filterZips(rows: ZipRow[], query: string): ZipRow[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return rows;
  return rows.filter((r) => `${r.city} ${r.zip} ${r.county}`.toLowerCase().includes(needle));
}

export function paginate<T>(rows: T[], page: number, size = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(rows.length / size));
  const current = Math.min(Math.max(1, page), pageCount);
  const start = (current - 1) * size;
  return { pageCount, current, start, rows: rows.slice(start, start + size) };
}
