"use client";

import { forwardRef, useId } from "react";
import { cn } from "@/lib/cn";
import Field, { fieldClass, describedBy, borderClass } from "./Field";

const Input = forwardRef(function Input(
  { label, error, hint, id, className, ...props },
  ref
) {
  const autoId = useId();
  const inputId = id || autoId;

  return (
    <Field id={inputId} label={label} error={error} hint={hint}>
      <input
        ref={ref}
        id={inputId}
        aria-invalid={!!error}
        aria-describedby={describedBy(inputId, error, hint)}
        className={cn(fieldClass, "h-11", borderClass(error), className)}
        {...props}
      />
    </Field>
  );
});

export default Input;