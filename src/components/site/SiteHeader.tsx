import { Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  Building2,
  FileText,
  Home,
  LogIn,
  Mail,
  MapPin,
  MoreVertical,
  Phone,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { Brand } from "./Brand";

const PHONE_PATTERN = /^[\d\s()+.-]{7,}$/;

export function SiteHeader() {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    setQuery("");
    void navigate({ to: PHONE_PATTERN.test(q) ? "/phone-search" : "/people-search", search: { q } });
  }

  const mobileLink =
    "flex items-center gap-3 border-b border-border px-6 py-3 text-lg text-navy hover:bg-accent";

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-20 bg-background shadow-card">
      <div className="flex h-full items-center justify-between gap-3 px-4 sm:px-6">
        <Link to="/" aria-label="Questora home" className="shrink-0">
          <Brand />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-2 pr-4 md:flex">
          <button
            type="button"
            aria-label="Open search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((v) => !v)}
            className="rounded-sm px-4 py-2 text-navy hover:bg-accent"
          >
            <Search className="size-5" strokeWidth={3} />
          </button>
          <Link
            to="/people-search"
            className="rounded-sm px-4 py-1.5 text-xl text-navy hover:bg-accent"
            activeProps={{ className: "bg-accent" }}
          >
            People Search
          </Link>
          <Link
            to="/phone-search"
            className="ml-3 rounded-sm bg-primary px-4 py-1.5 text-xl font-semibold text-primary-foreground shadow-button hover:bg-primary/85"
          >
            Phone Search
          </Link>
        </nav>

        <div className="flex items-center md:hidden">
          <button
            type="button"
            aria-label="Open search"
            aria-expanded={searchOpen}
            onClick={() => {
              setSearchOpen((v) => !v);
              setMenuOpen(false);
            }}
            className="rounded-sm p-3 text-navy hover:bg-accent"
          >
            <Search className="size-6" strokeWidth={3} />
          </button>
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((v) => !v);
              setSearchOpen(false);
            }}
            className="rounded-sm p-3 text-navy hover:bg-accent"
          >
            <MoreVertical className="size-6" strokeWidth={3} />
          </button>
        </div>
      </div>

      {searchOpen && (
        <form
          role="search"
          onSubmit={onSubmit}
          className="absolute inset-x-0 top-20 border-t border-border bg-background px-4 py-4 shadow-card md:left-auto md:right-6 md:w-[460px] md:rounded-b-md"
        >
          <div className="flex">
            <input
              type="search"
              autoFocus
              required
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search"
              className="min-w-0 flex-1 rounded-l-sm border border-input bg-background px-4 py-2 text-lg text-navy outline-hidden focus:border-brand"
            />
            <button
              type="submit"
              aria-label="Search"
              className="rounded-r-sm bg-primary px-5 text-primary-foreground hover:bg-primary/85"
            >
              <Search className="size-5" strokeWidth={3} />
            </button>
          </div>
          <div className="mt-3 space-y-1 text-sm text-muted-foreground">
            <p className="font-semibold text-navy">Search example</p>
            <p className="flex items-center gap-2">
              <Building2 className="size-4 text-brand" /> Riverside Dental Clinic
            </p>
            <p className="flex items-center gap-2">
              <MapPin className="size-4 text-brand" /> City Library, Manhattan, NY
            </p>
            <p className="flex items-center gap-2">
              <Phone className="size-4 text-brand" /> (123) 999-9999
            </p>
          </div>
        </form>
      )}

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="absolute inset-x-0 top-20 bg-background shadow-card md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <Link to="/" className={mobileLink}>
            <Home className="size-5 text-brand" /> Home
          </Link>
          <Link to="/people-search" className={mobileLink}>
            <Users className="size-5 text-brand" /> People Search
          </Link>
          <Link to="/phone-search" className={mobileLink}>
            <Phone className="size-5 text-brand" /> Phone Search
          </Link>
          <Link to="/login" className={mobileLink}>
            <LogIn className="size-5 text-brand" /> Login
          </Link>
          <Link to="/privacy" className={mobileLink}>
            <FileText className="size-5 text-brand" /> Privacy
          </Link>
          <Link to="/removal" className={mobileLink}>
            <Trash2 className="size-5 text-brand" /> Removal
          </Link>
          <div className="p-4">
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2 text-lg font-semibold text-primary-foreground shadow-button"
            >
              <Mail className="size-5" /> Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
