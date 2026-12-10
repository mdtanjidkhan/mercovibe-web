import { forwardRef } from "react";

const inputClass =
  "h-11 w-full rounded-lg border border-line bg-white px-3 text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20";

const FormField = forwardRef(function FormField(
  { label, error, as = "input", children, ...props },
  ref
) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      {as === "select" ? (
        <select ref={ref} className={inputClass} {...props}>
          {children}
        </select>
      ) : (
        <input ref={ref} className={inputClass} {...props} />
      )}
      {error && <p className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
});

export default FormField;