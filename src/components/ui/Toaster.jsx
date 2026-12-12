"use client";

import { CircleCheck, CircleAlert, Info, X } from "lucide-react";
import { useToastStore } from "@/store/toastStore";
import { cn } from "@/lib/cn";

const styles = {
  success: { icon: CircleCheck, bar: "border-l-success", color: "text-success" },
  error: { icon: CircleAlert, bar: "border-l-danger", color: "text-danger" },
  info: { icon: Info, bar: "border-l-accent", color: "text-accent" },
};

export default function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  const remove = useToastStore((s) => s.remove);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-20 z-[60] flex flex-col items-center gap-2 md:inset-x-auto md:bottom-4 md:right-4 md:items-end"
    >
      {toasts.map((t) => {
        const s = styles[t.type] || styles.info;
        const Icon = s.icon;
        return (
          <div
            key={t.id}
            role="status"
            className={cn(
              "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border border-l-4 border-line bg-white p-3 shadow-pop",
              s.bar
            )}
          >
            <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", s.color)} />
            <p className="flex-1 text-sm text-ink">{t.message}</p>
            <button
              aria-label="Dismiss"
              onClick={() => remove(t.id)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-ink/50 hover:bg-surface"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}