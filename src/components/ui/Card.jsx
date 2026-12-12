import { cn } from "@/lib/cn";

export default function Card({ className, padded = true, children }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-line bg-white shadow-card",
        padded && "p-5",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, description, action }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold text-navy">{title}</h2>
        {description && <p className="mt-0.5 text-sm text-ink/70">{description}</p>}
      </div>
      {action}
    </div>
  );
}