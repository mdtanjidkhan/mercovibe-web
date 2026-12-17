"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { READY } from "@/config/site";
import { cn } from "@/lib/cn";

// Search পেজ (Task 11) তৈরি না হওয়া পর্যন্ত বন্ধ থাকে
export default function SearchBar({ className }) {
  const router = useRouter();
  const [text, setText] = useState("");
  const enabled = READY.search;

  const submit = (e) => {
    e.preventDefault();
    const q = text.trim();
        if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <form role="search" onSubmit={submit} className={cn("relative", className)}>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/50" />
      <input
        type="search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={!enabled}
        aria-label="Search products"
        placeholder={enabled ? "Search products" : "Search opens soon"}
        className="h-11 w-full rounded-lg border border-line bg-white pl-10 pr-3 text-ink outline-none placeholder:text-ink/40 focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:bg-surface"
      />
    </form>
  );
}