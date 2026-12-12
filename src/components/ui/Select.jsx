"use client";

import { forwardRef, useId } from "react";
import { cn } from "@/lib/cn";
import Field, { fieldClass, describedBy, borderClass } from "./Field";

// Native select ব্যবহার করা হয়েছে: মোবাইলে সবচেয়ে ভালো কাজ করে
const Select = forwardRef(function Select(
  { label, error, hint, id, className, children, ...props },
  ref
) {
  const autoId = useId();
  const selectId = id || autoId;

  return (
    <Field id={selectId} label={label} error={error} hint={hint}>
      <select
        ref={ref}
        id={selectId}
        aria-invalid={!!error}
        aria-describedby={describedBy(selectId, error, hint)}
        className={cn(fieldClass, "h-11", borderClass(error), className)}
        {...props}
      >
        {children}
      </select>
    </Field>
  );
});

export default Select;