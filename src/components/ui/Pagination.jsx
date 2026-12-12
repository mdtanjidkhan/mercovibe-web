"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

function getPages(page, total) {
  const set = new Set([1, total, page - 1, page, page + 1]);
  const sorted = [...set].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const out = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push(`gap-${p}`);
    out.push(p);
  });
  return out;
}

const btn =
  "flex h-11 min-w-11 items-center justify-center rounded-lg border px-3 text-sm md:h-9 md:min-w-9";

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-1.5">
      <button
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={cn(btn, "border-line bg-white text-navy hover:bg-surface disabled:opacity-50")}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      {getPages(page, totalPages).map((p) =>
        typeof p === "string" ? (
          <span key={p} className="px-1 text-ink/50">…</span>
        ) : (
          <button
            key={p}
            aria-current={p === page ? "page" : undefined}
            onClick={() => onPageChange(p)}
            className={cn(
              btn,
              p === page
                ? "border-accent bg-accent text-white"
                : "border-line bg-white text-navy hover:bg-surface"
            )}
          >
            {p}
          </button>
        )
      )}

      <button
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={cn(btn, "border-line bg-white text-navy hover:bg-surface disabled:opacity-50")}
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}