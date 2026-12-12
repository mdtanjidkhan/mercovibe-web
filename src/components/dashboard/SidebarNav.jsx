"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { canSee } from "@/lib/permissions";
import Badge from "@/components/ui/Badge";

export default function SidebarNav({ items, user, onNavigate }) {
  const pathname = usePathname();
  const base = items[0].href;
  const visible = items.filter((item) => canSee(user, item));
  const rowClass = "flex h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium";

  return (
    <nav aria-label="Dashboard" className="space-y-1">
      {visible.map((item) => {
        const Icon = item.icon;

        if (!item.ready) {
          return (
            <div
              key={item.href}
              aria-disabled="true"
              className={cn(rowClass, "cursor-not-allowed text-ink/40")}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="flex-1 truncate">{item.label}</span>
              <Badge className="text-[10px]">Soon</Badge>
            </div>
          );
        }

        const active = item.href === base ? pathname === base : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              rowClass,
              active ? "bg-accent/10 text-[#2A5FB8]" : "text-ink hover:bg-surface"
            )}
          >
            <Icon className="h-5 w-5 shrink-0" />
            <span className="flex-1 truncate">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}