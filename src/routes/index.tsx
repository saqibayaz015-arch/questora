import { createFileRoute, Link } from "@tanstack/react-router";
import { CardHeading, PageCard, PageTitle } from "@/components/site/PageShell";
import { STATES } from "@/data/states";

const TITLE = "Questora — Business & Public Directory";
const DESCRIPTION =
  "Find what matters. Browse business and public directories for every US state, city and zip code.";

// No og:image here, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <>
      <PageTitle>Business &amp; Public Directories</PageTitle>
      <PageCard>
        <CardHeading>Directories by State</CardHeading>
        <p className="mt-4 text-center text-foreground">
          Find your local directory by selecting the state, city and zip code.
        </p>
        <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
          {STATES.map((state, index) => (
            <li key={state.slug}>
              <Link
                to="/directory/$state"
                params={{ state: state.slug }}
                title={state.label}
                className="group relative block aspect-square overflow-hidden bg-navy"
              >
                <img
                  src={state.image}
                  alt=""
                  width={400}
                  height={400}
                  {...(index < 6 ? {} : { loading: "lazy" as const })}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-navy/45 p-1 text-center text-[11px] font-bold uppercase leading-tight text-navy-foreground transition-colors group-hover:bg-navy/20 group-focus-visible:bg-navy/20 sm:text-xs">
                  <span className="[text-shadow:0_1px_3px_var(--navy)]">{state.label}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </PageCard>
    </>
  );
}
