import { Link } from "@tanstack/react-router";
import { Facebook, FileText, Home, Instagram, Linkedin, LogIn, Mail, Trash2, Twitter, Youtube } from "lucide-react";
import { Brand } from "./Brand";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const SOCIALS = [
  { label: "Facebook", Icon: Facebook },
  { label: "Twitter", Icon: Twitter },
  { label: "Instagram", Icon: Instagram },
  { label: "LinkedIn", Icon: Linkedin },
  { label: "YouTube", Icon: Youtube },
];

export function SiteFooter() {
  const link = "inline-flex items-center gap-1.5 text-navy hover:underline";
  return (
    <footer className="relative md:-mt-28 md:h-[500px]">
      {/* Desktop: white sweep on the left, navy sweep on the right */}
      <svg
        aria-hidden
        viewBox="0 0 500 250"
        preserveAspectRatio="none"
        className="absolute inset-0 hidden size-full md:block"
      >
        <path d="M 220 250 q 80 -150 280 -125 L 500 250" className="fill-navy/85" />
        <path d="M 0 0 q 250 150 280 250 L 0 250" className="fill-background" />
      </svg>
      {/* Mobile: a single white sweep */}
      <svg
        aria-hidden
        viewBox="0 0 500 250"
        preserveAspectRatio="none"
        className="block h-28 w-full md:hidden"
      >
        <path d="M 0 0 q 280 80 500 250 L 0 250" className="fill-background" />
      </svg>

      <div className="relative bg-background px-6 pb-8 pt-2 md:absolute md:bottom-10 md:left-20 md:bg-transparent md:p-0">
        <ul className="space-y-3 text-base">
          <li>
            <Link to="/" className={link}>
              <Home className="size-4" /> Home
            </Link>
          </li>
          <li>
            <Link to="/login" className={link}>
              <LogIn className="size-4" /> Login
            </Link>
          </li>
          <li>
            <Link to="/removal" className={link}>
              <Trash2 className="size-4" /> Removal
            </Link>
          </li>
          <li>
            <Link to="/contact" className={link}>
              <Mail className="size-4" /> Contact
            </Link>
          </li>
          <li>
            <Link to="/privacy" className={link}>
              <FileText className="size-4" /> Privacy
            </Link>
          </li>
        </ul>
        <div className="mt-8">
          <Brand size="sm" />
          <p className="mt-1 text-sm text-muted-foreground">
            {new Date().getFullYear()} All rights reserved
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Data from{" "}
            <a href="https://www.geonames.org/" target="_blank" rel="noreferrer" className="underline">
              GeoNames
            </a>{" "}
            (CC BY)
          </p>
        </div>
      </div>

      <div className="relative bg-navy px-6 py-8 text-navy-foreground md:absolute md:bottom-4 md:right-6 md:bg-transparent md:p-0 md:text-right">
        <p className="text-sm">Follow us:</p>
        <ul className="mt-2 flex gap-5 md:justify-end">
          {SOCIALS.map(({ label, Icon }) => (
            <li key={label}>
              <span role="img" aria-label={label} title={label}>
                <Icon className="size-7" />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm">Search By Name:</p>
        <ul className="mt-1 flex flex-wrap gap-x-1.5 gap-y-1 text-sm font-bold md:justify-end">
          {LETTERS.map((letter) => (
            <li key={letter}>
              <Link
                to="/people-search"
                search={{ q: letter }}
                aria-label={`Names starting with ${letter}`}
                className="px-0.5 hover:underline"
              >
                {letter}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
