import Card from "@/components/ui/Card";

// items: [{ label, value, icon }]  (value না থাকলে "—" দেখায়)
export default function DashboardStats({ items }) {
  const noData = items.every((i) => i.value === undefined || i.value === null);

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {items.map(({ label, value, icon: Icon }) => (
          <Card key={label} className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm text-ink/70">{label}</p>
              <p className="mt-1 truncate text-2xl font-semibold text-navy">{value ?? "—"}</p>
            </div>
            {Icon && (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon className="h-5 w-5" />
              </div>
            )}
          </Card>
        ))}
      </div>
      {noData && (
        <p className="mt-3 text-sm text-ink/60">
          Live numbers will appear here as each module is built.
        </p>
      )}
    </div>
  );
}