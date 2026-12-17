import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";
import { CardHeading, PageCard, PageTitle } from "@/components/site/PageShell";
import { findState } from "@/data/states";
import { filterZips, paginate, PAGE_SIZE, zipsQuery } from "@/data/zips";

export const Route = createFileRoute("/directory/$state")({
  validateSearch: (search: Record<string, unknown>): { q?: string; page?: number } => {
    // A typed ZIP such as 36104 arrives from the URL as a number.
    const raw = search["q"];
    const q = typeof raw === "string" ? raw : typeof raw === "number" ? String(raw) : "";
    const page = Number(search["page"]);
    return {
      ...(q ? { q } : {}),
      ...(Number.isInteger(page) && page > 1 ? { page } : {}),
    };
  },
  loader: ({ params }) => {
    const state = findState(params.state);
    if (!state) throw notFound();
    return { state };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "Directory — Questora" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.state.label} Directory — Questora`;
    const description = `Browse the Questora directory for ${loaderData.state.name}: cities, ZIP codes and counties.`;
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
  const { state } = Route.useLoaderData();
  const search = Route.useSearch();
  const q = String(search.q ?? "");
  const page = search.page ?? 1;
  const navigate = Route.useNavigate();
  const { data, isPending, isError } = useQuery(zipsQuery(state.abbr));

  const places = data ?? [];
  const filtered = filterZips(places, q);
  const { pageCount, current, start, rows } = paginate(filtered, page);
  const control =
    "rounded-sm border border-input bg-background px-2 py-1 text-navy outline-hidden focus:border-brand";
  const pager =
    "rounded-sm border border-input px-3 py-1 text-navy hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40";
  const notice = "mt-8 rounded-sm bg-muted px-4 py-8 text-center text-muted-foreground";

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
        <CardHeading>Cities and ZIP codes in {state.name}</CardHeading>
        <p className="mt-4 text-center">Find your local directory by selecting the place.</p>

        {isPending ? (
          <p role="status" className={notice}>
            Loading cities and ZIP codes…
          </p>
        ) : isError ? (
          <p role="alert" className={notice}>
            The list for {state.name} could not be loaded. Please refresh the page.
          </p>
        ) : places.length === 0 ? (
          <p className={notice}>No places are listed for {state.name} yet.</p>
        ) : (
          <>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
              <p>{PAGE_SIZE} entries per page</p>
              <label className="flex items-center gap-2">
                Search:
                <input
                  type="search"
                  value={q}
                  placeholder="City, ZIP or county"
                  onChange={(e) =>
                    void navigate({
                      to: ".",
                      search: (prev) => ({ ...prev, q: e.target.value, page: 1 }),
                      replace: true,
                    })
                  }
                  className={`${control} w-48`}
                />
              </label>
            </div>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-navy text-navy-foreground">
                    <th scope="col" className="px-3 py-2.5 font-semibold">Place</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">ZIP code</th>
                    <th scope="col" className="px-3 py-2.5 font-semibold">County</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p) => (
                    <tr key={p.zip} className="border-b border-border odd:bg-muted/60">
                      <td className="px-3 py-2.5">
                        <Link
                          to="/directory/$state/$zip"
                          params={{ state: state.slug, zip: p.zip }}
                          className="font-semibold text-primary underline hover:no-underline"
                        >
                          Directory of {p.city}, {state.abbr}
                        </Link>
                      </td>
                      <td className="px-3 py-2.5 tabular-nums">
                        <Link
                          to="/directory/$state/$zip"
                          params={{ state: state.slug, zip: p.zip }}
                          aria-label={`ZIP ${p.zip}, ${p.city}`}
                          className="font-semibold text-primary hover:underline"
                        >
                          {p.zip}
                        </Link>
                      </td>
                      <td className="px-3 py-2.5">{p.county}</td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={3} className="px-3 py-8 text-center text-muted-foreground">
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
