import type { ReactNode } from "react";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-brand-pattern pt-20">
      <SiteHeader />
      {/* Curved sweeps behind the page title */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-20 h-[600px]">
        <svg viewBox="0 0 500 250" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <path d="M 500 125 q -300 0 -320 -250 L 500 0" className="fill-navy/75" />
        </svg>
        <svg viewBox="0 0 500 250" preserveAspectRatio="none" className="absolute inset-0 size-full">
          <path d="M 0 0 q 250 250 500 0" className="fill-background" />
        </svg>
      </div>
      <main className="relative z-10 flex-1 px-3 pb-10 sm:px-6 md:min-h-[640px]">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageTitle({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <h1 className="mx-auto max-w-4xl px-2 pb-7 pt-5 text-center text-3xl font-bold text-navy sm:text-5xl">
      {children}
      {sub && <span className="block text-xl font-light sm:ml-3 sm:inline sm:text-[28px]">{sub}</span>}
    </h1>
  );
}

export function PageCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <article
      className={`mx-auto w-full max-w-[920px] rounded-md bg-card p-5 shadow-card sm:p-9 ${className}`}
    >
      {children}
    </article>
  );
}

export function CardHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-center text-2xl font-extrabold text-brand sm:text-[32px]">{children}</h2>;
}

export function ComingSoonNote({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="mt-5 rounded-sm border border-brand/40 bg-accent px-4 py-3 text-center text-navy">
      {children}
    </p>
  );
}
