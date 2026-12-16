import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ComingSoonNote, PageCard, PageTitle } from "@/components/site/PageShell";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — Questora" },
      { name: "description", content: "Sign in to your Questora account." },
      { property: "og:title", content: "Login — Questora" },
      { property: "og:description", content: "Sign in to your Questora account." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/login" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/login" }],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [sent, setSent] = useState(false);
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <>
      <PageTitle>Login</PageTitle>
      <PageCard className="max-w-[560px]">
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1 block font-semibold">Email</span>
            <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-lg text-navy outline-hidden placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-ring/40" />
          </label>
          <label className="block">
            <span className="mb-1 block font-semibold">Password</span>
            <input type="password" name="password" required autoComplete="current-password" placeholder="Password" className="w-full rounded-sm border border-input bg-background px-4 py-2.5 text-lg text-navy outline-hidden placeholder:text-muted-foreground focus:border-brand focus:ring-3 focus:ring-ring/40" />
          </label>
          <button type="submit" className="mx-auto mt-5 block rounded-sm bg-primary px-6 py-1.5 text-xl font-semibold text-primary-foreground shadow-button hover:bg-primary/85">
            Login
          </button>
        </form>
        {sent && <ComingSoonNote>Accounts aren&apos;t available yet. Sign-in will open soon.</ComingSoonNote>}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Need help?{" "}
          <Link to="/contact" className="font-semibold text-primary hover:underline">
            Contact us
          </Link>
        </p>
      </PageCard>
    </>
  );
}
