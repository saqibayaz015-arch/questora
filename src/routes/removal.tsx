import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ComingSoonNote, PageTitle } from "@/components/site/PageShell";

export const Route = createFileRoute("/removal")({
  head: () => ({
    meta: [
      { title: "Edit or remove records — Questora" },
      { name: "description", content: "Ask Questora to edit or remove a listing from the directory." },
      { property: "og:title", content: "Edit or remove records — Questora" },
      { property: "og:description", content: "Ask Questora to edit or remove a listing from the directory." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/removal" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/removal" }],
  }),
  component: RemovalPage,
});

function RemovalPage() {
  const [sent, setSent] = useState(false);
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <>
      <PageTitle>Edit records from our database</PageTitle>
      <article className="mx-auto w-full max-w-[700px] rounded-md bg-navy/85 p-5 shadow-card sm:p-7">
        <form onSubmit={onSubmit}>
          <input
            type="tel"
            name="phone"
            required
            inputMode="tel"
            minLength={7}
            placeholder="Phone number"
            aria-label="Phone number"
            className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-lg text-navy outline-hidden placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-ring/40"
          />
          <button type="submit" className="mx-auto mt-5 block rounded-sm bg-primary px-6 py-1.5 text-xl font-semibold text-primary-foreground shadow-button hover:bg-primary/85">
            Search
          </button>
        </form>
        {sent && (
          <ComingSoonNote>
            Record removal isn&apos;t connected yet. Please use the Contact page for now.
          </ComingSoonNote>
        )}
      </article>
    </>
  );
}
