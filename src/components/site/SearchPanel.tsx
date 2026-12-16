import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";

export function SearchPanel({
  placeholder,
  initial = "",
  onSearch,
}: {
  placeholder: string;
  initial?: string;
  onSearch: (query: string) => void;
}) {
  const [value, setValue] = useState(initial);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = value.trim();
    if (q) onSearch(q);
  }

  return (
    <article className="mx-auto w-full max-w-[920px] rounded-md bg-navy/85 p-4 shadow-card sm:p-7">
      <form role="search" onSubmit={onSubmit} className="flex">
        <input
          type="search"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          autoComplete="off"
          className="min-w-0 flex-1 rounded-l-sm bg-background px-4 py-3 text-lg text-navy outline-hidden placeholder:text-muted-foreground focus:ring-3 focus:ring-ring sm:text-2xl"
        />
        <button
          type="submit"
          aria-label="Search"
          className="rounded-r-sm bg-primary px-5 text-primary-foreground hover:bg-primary/85 sm:px-7"
        >
          <Search className="size-6" strokeWidth={3} />
        </button>
      </form>
    </article>
  );
}
