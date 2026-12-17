import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";
import { ListingDirectory } from "@/components/site/ListingDirectory";
import { CardHeading, PageCard, PageTitle } from "@/components/site/PageShell";
import { findState } from "@/data/states";
import { zipsQuery } from "@/data/zips";

export const Route = createFileRoute("/directory/$state_/$zip")({
  loader: ({ params }) => {
    const state = findState(params.state);
    if (!state || !/^\d{5}$/.test(params.zip)) throw notFound();
    return { state, zip: params.zip };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return { meta: [{ title: "ZIP code — Questora" }, { name: "robots", content: "noindex" }] };
    }
    const title = `ZIP ${loaderData.zip}, ${loaderData.state.name} — Questora`;
    const description = `Business and public directory, county and map for ZIP code ${loaderData.zip} in ${loaderData.state.name}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `/directory/${params.state}/${params.zip}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/directory/${params.state}/${params.zip}` }],
    };
  },
  component: ZipPage,
  notFoundComponent: ZipNotFound,
  errorComponent: ZipError,
});

function ZipNotFound() {
  return (
    <>
      <PageTitle>ZIP code not found</PageTitle>
      <PageCard className="text-center">
        <p>We don&apos;t have a page for that ZIP code.</p>
        <Link to="/" className="mt-4 inline-block font-semibold text-primary hover:underline">
          Back to all states
        </Link>
      </PageCard>
    </>
  );
}

function ZipError() {
  return (
    <>
      <PageTitle>This page didn&apos;t load</PageTitle>
      <PageCard className="text-center">
        <Link to="/" className="font-semibold text-primary hover:underline">
          Back to all states
        </Link>
      </PageCard>
    </>
  );
}

function ZipPage() {
  const { state, zip } = Route.useLoaderData();
  const { data, isPending, isError } = useQuery(zipsQuery(state.abbr));
  const row = data?.find((r) => r.zip === zip);
  const notice = "rounded-sm bg-muted px-4 py-8 text-center text-muted-foreground";
  const back = (
    <Link
      to="/directory/$state"
      params={{ state: state.slug }}
      className="mt-6 inline-block font-semibold text-primary hover:underline"
    >
      Back to {state.name}
    </Link>
  );

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[920px] flex-wrap items-center gap-1.5 pt-4 text-sm text-navy"
      >
        <Link to="/" aria-label="Home" className="text-primary hover:underline">
          <Home className="size-4" />
        </Link>
        <ChevronRight className="size-4 text-brand" />
        <Link to="/" className="hover:underline">
          Directories
        </Link>
        <ChevronRight className="size-4 text-brand" />
        <Link to="/directory/$state" params={{ state: state.slug }} className="hover:underline">
          {state.name}
        </Link>
        <ChevronRight className="size-4 text-brand" />
        <span aria-current="page">{zip}</span>
      </nav>
      <PageTitle sub={row ? `${row.city}, ${state.abbr}` : undefined}>ZIP {zip}</PageTitle>
      <PageCard>
        {isPending ? (
          <p role="status" className={notice}>
            Loading ZIP code…
          </p>
        ) : isError ? (
          <div className="text-center">
            <p role="alert" className={notice}>
              This ZIP code could not be loaded. Please refresh the page.
            </p>
            {back}
          </div>
        ) : !row ? (
          <div className="text-center">
            <p className={notice}>
              ZIP code {zip} is not listed in {state.name}.
            </p>
            {back}
          </div>
        ) : (
          <>
            <CardHeading>
              {row.city}, {state.abbr} {row.zip}
            </CardHeading>
            <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                ["City", row.city],
                ["ZIP code", row.zip],
                ["County", row.county],
              ].map(([label, value]) => (
                <div key={label} className="rounded-sm bg-muted/60 px-4 py-3 text-center">
                  <dt className="text-xs font-semibold uppercase text-muted-foreground">{label}</dt>
                  <dd className="mt-1 text-lg font-bold text-navy">{value}</dd>
                </div>
              ))}
            </dl>
            <ZipMap lat={row.lat} lng={row.lng} label={`${row.city}, ${state.abbr} ${row.zip}`} />
            <div className="text-center">{back}</div>
          </>
        )}
      </PageCard>
      {row && <ListingDirectory lat={row.lat} lng={row.lng} label={`${row.city}, ${state.abbr} ${row.zip}`} />}
    </>
  );
}

function ZipMap({ lat, lng, label }: { lat: number; lng: number; label: string }) {
  const span = 0.06;
  const bbox = [lng - span, lat - span / 2, lng + span, lat + span / 2].join(",");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat},${lng}`;
  return (
    <figure className="mt-6">
      <iframe
        title={`Map of ${label}`}
        src={src}
        loading="lazy"
        className="h-[380px] w-full rounded-sm border border-border"
      />
      <figcaption className="mt-2 text-center text-sm text-muted-foreground">
        <a
          href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=13/${lat}/${lng}`}
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline"
        >
          View larger map
        </a>{" "}
        · Map © OpenStreetMap contributors
      </figcaption>
    </figure>
  );
}
