"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

export default function SearchInput({
  value,
  onChange,
  onSubmit,
  placeholder = "Search...",
  className,
}) {
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(value);
      }}
      className={cn("relative", className)}
    >
      <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/50" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="h-11 w-full rounded-lg border border-line bg-white pl-10 pr-10 text-ink outline-none placeholder:text-ink/40 focus:border-accent focus:ring-2 focus:ring-accent/20 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-ink/50 hover:bg-surface"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </form>
  );
}