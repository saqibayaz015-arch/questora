import { createFileRoute } from "@tanstack/react-router";
import { ComingSoonNote, PageCard, PageTitle } from "@/components/site/PageShell";
import { SearchPanel } from "@/components/site/SearchPanel";

const TITLE = "Phone search — Questora";
const DESCRIPTION = "Reverse phone lookup: search the Questora directory by phone number.";

export const Route = createFileRoute("/phone-search")({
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
      { property: "og:url", content: "/phone-search" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/phone-search" }],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <>
      <PageTitle sub="Reverse Phone Lookup">Phone search</PageTitle>
      <SearchPanel
        key={q ?? ""}
        placeholder="Phone search"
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
