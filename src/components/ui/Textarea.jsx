"use client";

import { forwardRef, useId } from "react";
import { cn } from "@/lib/cn";
import Field, { fieldClass, describedBy, borderClass } from "./Field";

const Textarea = forwardRef(function Textarea(
  { label, error, hint, id, className, rows = 4, ...props },
  ref
) {
  const autoId = useId();
  const areaId = id || autoId;

  return (
    <Field id={areaId} label={label} error={error} hint={hint}>
      <textarea
        ref={ref}
        id={areaId}
        rows={rows}
        aria-invalid={!!error}
        aria-describedby={describedBy(areaId, error, hint)}
        className={cn(fieldClass, "py-2.5", borderClass(error), className)}
        {...props}
      />
    </Field>
  );
});

export default Textarea;