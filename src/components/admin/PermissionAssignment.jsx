"use client";

import { PERMISSION_GROUPS } from "@/config/permissions";

export default function PermissionAssignment({ value = [], onChange, error }) {
  const toggle = (perm) =>
    onChange(value.includes(perm) ? value.filter((p) => p !== perm) : [...value, perm]);

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-ink">Permissions</legend>
      <div className="space-y-4">
        {PERMISSION_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink/60">
              {group.title}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {group.items.map((item) => (
                <label
                  key={item.value}
                  className="flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-line px-3 text-sm hover:bg-surface"
                >
                  <input
                    type="checkbox"
                    className="h-4 w-4"
                    checked={value.includes(item.value)}
                    onChange={() => toggle(item.value)}
                  />
                  {item.label}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      {error && <p className="mt-2 text-sm text-danger">{error}</p>}
    </fieldset>
  );
}