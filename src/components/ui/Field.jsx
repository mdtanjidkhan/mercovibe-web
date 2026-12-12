import { cn } from "@/lib/cn";

export const fieldClass =
  "w-full rounded-lg border bg-white px-3 text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:cursor-not-allowed disabled:bg-surface";

export const describedBy = (id, error, hint) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

export default function Field({ id, label, error, hint, children, className }) {
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink/60">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const borderClass = (error) => cn(error ? "border-danger" : "border-line");