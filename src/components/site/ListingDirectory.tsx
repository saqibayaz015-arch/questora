import { useQuery } from "@tanstack/react-query";
import { CardHeading, PageCard } from "./PageShell";
import { groupListings, listingsQuery } from "@/data/listings";

export function ListingDirectory({ lat, lng, label }: { lat: number; lng: number; label: string }) {
  const { data, isPending, isError, refetch, isFetching } = useQuery(listingsQuery(lat, lng));
  const notice = "mt-6 rounded-sm bg-muted px-4 py-8 text-center text-muted-foreground";
  const groups = groupListings(data ?? []);

  return (
    <PageCard className="mt-6">
      <CardHeading>Directory of {label}</CardHeading>
      <p className="mt-3 text-center text-sm text-muted-foreground">
        Businesses and public places within about 2 miles. Listings ©{" "}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="underline">
          OpenStreetMap
        </a>{" "}
        contributors.
      </p>

      {isPending || (isError && isFetching) ? (
        <p role="status" className={notice}>
          Loading the directory… this can take a minute or two.
        </p>
      ) : isError ? (
        <div role="alert" className={notice}>
          <p>The directory could not be loaded right now.</p>
          <button
            type="button"
            onClick={() => void refetch()}
            className="mt-3 rounded-sm bg-primary px-4 py-2 font-semibold text-primary-foreground hover:bg-primary/85"
          >
            Try again
          </button>
        </div>
      ) : groups.length === 0 ? (
        <p className={notice}>No listings are available for this area yet.</p>
      ) : (
        <>
          <p role="status" className="mt-5 border-b-2 border-navy pb-1 text-right font-bold text-navy">
            {data?.length} listings
          </p>
          {groups.map((group) => (
            <section key={group.letter} aria-label={`Listings under ${group.letter}`} className="mt-5">
              <h3 className="bg-navy py-1.5 text-center text-xl font-bold text-navy-foreground">{group.letter}</h3>
              <ul className="mt-2 text-sm sm:text-base">
                {group.items.map((item) => (
                  <li key={item.id} className="flex items-baseline gap-2 py-0.5">
                    <span className="min-w-0">
                      <span className="font-bold text-navy">{item.name}</span>
                      {item.address && <span className="ml-2 italic">{item.address}</span>}
                    </span>
                    <span aria-hidden className="min-w-4 flex-1 border-b-2 border-dotted border-muted-foreground/50" />
                    <span className="shrink-0 tabular-nums">
                      {item.phone ? (
                        <a href={`tel:${item.phone.replace(/[^\d+]/g, "")}`} className="hover:underline">
                          {item.phone}
                        </a>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </>
      )}
    </PageCard>
  );
}
