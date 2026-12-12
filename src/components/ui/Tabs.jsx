"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";

// tabs: [{ value, label, content }]
export default function Tabs({ tabs, defaultValue, value, onValueChange, className }) {
  return (
    <TabsPrimitive.Root
      defaultValue={value === undefined ? defaultValue ?? tabs[0]?.value : undefined}
      value={value}
      onValueChange={onValueChange}
      className={className}
    >
      <TabsPrimitive.List className="flex gap-1 overflow-x-auto border-b border-line">
        {tabs.map((t) => (
          <TabsPrimitive.Trigger
            key={t.value}
            value={t.value}
            className="h-11 shrink-0 border-b-2 border-transparent px-4 text-sm font-medium text-ink/70 hover:text-navy data-[state=active]:border-accent data-[state=active]:text-navy"
          >
            {t.label}
          </TabsPrimitive.Trigger>
        ))}
      </TabsPrimitive.List>
      {tabs.map((t) => (
        <TabsPrimitive.Content key={t.value} value={t.value} className="pt-4 outline-none">
          {t.content}
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}