import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CardHeading, ComingSoonNote, PageCard, PageTitle } from "@/components/site/PageShell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Questora" },
      { name: "description", content: "Get in touch with the Questora directory team." },
      { property: "og:title", content: "Contact — Questora" },
      { property: "og:description", content: "Get in touch with the Questora directory team." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <>
      <PageTitle>Contact</PageTitle>
      <PageCard className="max-w-[700px]">
        <CardHeading>Send us a message</CardHeading>
        <p className="mt-4 text-center">Questions about a listing or the directory? Write to us.</p>
        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1 block font-semibold">Name</span>
            <input type="text" name="name" required maxLength={100} autoComplete="name" className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-lg text-navy outline-hidden placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-ring/40" />
          </label>
          <label className="block">
            <span className="mb-1 block font-semibold">Email</span>
            <input type="email" name="email" required maxLength={255} autoComplete="email" className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-lg text-navy outline-hidden placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-ring/40" />
          </label>
          <label className="block">
            <span className="mb-1 block font-semibold">Message</span>
            <textarea name="message" required rows={5} maxLength={1000} className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-lg text-navy outline-hidden placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-ring/40" />
          </label>
          <button type="submit" className="mx-auto mt-5 block rounded-sm bg-primary px-6 py-1.5 text-xl font-semibold text-primary-foreground shadow-button hover:bg-primary/85">
            Send
          </button>
        </form>
        {sent && (
          <ComingSoonNote>
            The contact form isn&apos;t connected yet, so this message was not sent.
          </ComingSoonNote>
        )}
      </PageCard>
    </>
  );
}
