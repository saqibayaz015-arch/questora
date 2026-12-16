import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonNote, PageCard, PageTitle } from "@/components/site/PageShell";
import { SearchPanel } from "@/components/site/SearchPanel";

const TITLE = "People search — Questora";
const DESCRIPTION = "Search the Questora directory by name to find people, businesses and public listings.";

export const Route = createFileRoute("/people-search")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = typeof search["q"] === "string" ? search["q"].trim() : "";
    return q ? { q } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/people-search" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/people-search" }],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <>
      <PageTitle sub="Questora">People search</PageTitle>
      <SearchPanel
        key={q ?? ""}
        placeholder="People search"
        initial={q ?? ""}
        onSearch={(query) => void navigate({ to: ".", search: { q: query } })}
      />
      {q && (
        <PageCard className="mt-6 text-center">
          <h2 className="text-xl font-bold text-navy">Results for &ldquo;{q}&rdquo;</h2>
          <ComingSoonNote>
            Search isn&apos;t connected to live records yet, so there are no results to show.
          </ComingSoonNote>
        </PageCard>
      )}
    </>
  );
}
