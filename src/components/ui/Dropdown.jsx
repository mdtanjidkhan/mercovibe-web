"use client";

import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/cn";

const itemClass =
  "flex h-11 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm outline-none md:h-9 data-[highlighted]:bg-surface";

// items: [{ label, icon, onSelect, href, danger }, { separator: true }]
export default function Dropdown({ trigger, items, align = "end" }) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{trigger}</DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align={align}
          sideOffset={6}
          className="z-50 min-w-48 rounded-xl border border-line bg-white p-1.5 shadow-pop"
        >
          {items.map((item, i) => {
            if (item.separator) {
              return <DropdownMenu.Separator key={`sep-${i}`} className="my-1 h-px bg-line" />;
            }
            const Icon = item.icon;
            const content = (
              <>
                {Icon && <Icon className="h-4 w-4" />}
                {item.label}
              </>
            );
            const cls = cn(itemClass, item.danger ? "text-danger" : "text-ink");

            return item.href ? (
              <DropdownMenu.Item key={item.label} asChild>
                <Link href={item.href} className={cls}>
                  {content}
                </Link>
              </DropdownMenu.Item>
            ) : (
              <DropdownMenu.Item key={item.label} onSelect={item.onSelect} className={cls}>
                {content}
              </DropdownMenu.Item>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}