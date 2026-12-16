import { createFileRoute, Link } from "@tanstack/react-router";
import { PageCard, PageTitle } from "@/components/site/PageShell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy — Questora" },
      { name: "description", content: "How Questora handles information in its business and public directory." },
      { property: "og:title", content: "Privacy — Questora" },
      { property: "og:description", content: "How Questora handles information in its business and public directory." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    title: "Information in the directory",
    body: "Questora organises business and public listings by state, city and zip code. Listings are provided for general reference only.",
  },
  {
    title: "Information you give us",
    body: "When you contact us or ask for a record to be changed, we use the details you provide only to answer your request.",
  },
  {
    title: "Cookies",
    body: "We may use basic cookies to keep the site working and to understand how it is used. You can turn cookies off in your browser settings.",
  },
  {
    title: "Editing or removing a record",
    body: "If a listing is wrong or you want it removed, use the Removal page and we will review your request.",
  },
  {
    title: "Changes to this page",
    body: "We may update this page from time to time. The latest version is always shown here.",
  },
];

function PrivacyPage() {
  return (
    <>
      <PageTitle>Privacy</PageTitle>
      <PageCard>
        <div className="space-y-6">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-extrabold text-brand">{section.title}</h2>
              <p className="mt-2 leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-8 text-center">
          <Link to="/removal" className="font-semibold text-primary hover:underline">
            Removal
          </Link>
          {" · "}
          <Link to="/contact" className="font-semibold text-primary hover:underline">
            Contact
          </Link>
        </p>
      </PageCard>
    </>
  );
}
