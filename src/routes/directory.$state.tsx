import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";
import { CardHeading, PageCard, PageTitle } from "@/components/site/PageShell";
import placesByState from "@/data/places.json";
import { findState } from "@/data/states";

type Place = { place: string; zip: string; codes: string[]; cities: string[] };
const PLACES: Record<string, Place[]> = placesByState;
const PAGE_SIZES = [10, 25, 50];

export const Route = createFileRoute("/directory/$state")({
  validateSearch: (search: Record<string, unknown>): { q?: string; page?: number; size?: number } => {
    const q = typeof search["q"] === "string" ? search["q"] : "";
    const page = Number(search["page"]);
    const size = Number(search["size"]);
    return {
      ...(q ? { q } : {}),
      ...(Number.isInteger(page) && page > 1 ? { page } : {}),
      ...(PAGE_SIZES.includes(size) && size !== 10 ? { size } : {}),
    };
  },
  loader: ({ params }) => {
    const state = findState(params.state);
    if (!state) throw notFound();
    return { state, places: PLACES[state.slug] ?? [] };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Directory — Questora" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.state.label} Directory — Questora`;
    const description = `Browse the Questora directory for ${loaderData.state.name}: places, zip codes and area codes.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/directory/${params.state}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/directory/${params.state}` }],
    };
  },
  component: StatePage,
  notFoundComponent: StateNotFound,
  errorComponent: StateError,
});

function StateNotFound() {
  return (
    <>
      <PageTitle>Directory not found</PageTitle>
      <PageCard className="text-center">
        <p>We don&apos;t have a directory for that state.</p>
        <Link to="/" className="mt-4 inline-block font-semibold text-primary hover:underline">
          Back to all states
        </Link>
      </PageCard>
    </>
  );
}

function StateError() {
  return (
    <>
      <PageTitle>This directory didn&apos;t load</PageTitle>
      <PageCard className="text-center">
        <Link to="/" className="font-semibold text-primary hover:underline">
          Back to all states
        </Link>
      </PageCard>
    </>
  );
}

function StatePage() {
  const { state, places } = Route.useLoaderData();
  const { q = "", page = 1, size = 10 } = Route.useSearch();
  const navigate = Route.useNavigate();

  const needle = q.trim().toLowerCase();
  const filtered = needle
    ? places.filter((p) =>
        [p.place, p.zip, p.codes.join(" "), p.cities.join(" ")].join(" ").toLowerCase().includes(needle),
      )
    : places;
  const pageCount = Math.max(1, Math.ceil(filtered.length / size));
  const current = Math.min(page, pageCount);
  const start = (current - 1) * size;
  const rows = filtered.slice(start, start + size);
  const control =
    "rounded-sm border border-input bg-background px-2 py-1 text-navy outline-hidden focus:border-brand";
  const pager =
    "rounded-sm border border-input px-3 py-1 text-navy hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <>
      <nav aria-label="Breadcrumb" className="mx-auto flex max-w-[920px] items-center gap-1.5 pt-4 text-sm text-navy">
        <Link to="/" aria-label="Home" className="text-primary hover:underline">
          <Home className="size-4" />
        </Link>
        <ChevronRight className="size-4 text-brand" />
        <Link to="/" className="hover:underline">
          Directories
        </Link>
        <ChevronRight className="size-4 text-brand" />
        <span aria-current="page">{state.name}</span>
      </nav>
      <PageTitle>{state.label}</PageTitle>
      <PageCard>
        <CardHeading>Places in {state.name}</CardHeading>
        <p className="mt-4 text-center">Find your local directory by selecting the place.</p>

        {places.length === 0 ? (
          <p className="mt-8 rounded-sm bg-muted px-4 py-8 text-center text-muted-foreground">
            No places are listed for {state.name} yet.
          </p>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
              <label className="flex items-center gap-2">
                Show
                <select
                  value={size}
                  onChange={(e) =>
                    void navigate({
                      to: ".",
                      search: (prev) => ({ ...prev, size: Number(e.target.value), page: 1 }),
                      replace: true,
                    })
                  }
                  className={control}
                >
                  {PAGE_SIZES.map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
                entries
              </label>
              <label className="flex items-center gap-2">
                Search:
                <input
                  type="search"
                  value={q}
                  onChange={(e) =>
                    void navigate({
                      to: ".",
                      search: (prev) => ({ ...prev, q: e.target.value, page: 1 }),
                      replace: true,
                    })
                  }
                  className={`${control} w-44`}
                />
              </label>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-navy text-navy-foreground">
                    <th scope="col" className="px-3 py-2.5 font-semibold">Place</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Zip code</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Area code</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">Cities</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={`${p.place}-${p.zip}`} className="border-b border-border odd:bg-muted/60">
                      <td className="px-3 py-2.5 font-semibold text-primary">
                        Directory of {p.place}, {state.abbr}
                      </td>
                      <td className="px-3 py-2.5 tabular-nums">{p.zip}</td>
                      <td className="px-3 py-2.5 tabular-nums">{p.codes.join(", ")}</td>
                      <td className="px-3 py-2.5">{p.cities.length ? p.cities.join(", ") : p.place}</td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-3 py-8 text-center text-muted-foreground">
                        No matching places found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
              <p role="status">
                Showing {filtered.length === 0 ? 0 : start + 1} to {start + rows.length} of {filtered.length} entries
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={current <= 1}
                  onClick={() => void navigate({ to: ".", search: (prev) => ({ ...prev, page: current - 1 }) })}
                  className={pager}
                >
                  Previous
                </button>
                <span>
                  Page {current} of {pageCount}
                </span>
                <button
                  type="button"
                  disabled={current >= pageCount}
                  onClick={() => void navigate({ to: ".", search: (prev) => ({ ...prev, page: current + 1 }) })}
                  className={pager}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </PageCard>
    </>
  );
}
