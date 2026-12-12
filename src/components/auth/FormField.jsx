"use client";

import { forwardRef } from "react";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

const FormField = forwardRef(function FormField({ as = "input", children, ...props }, ref) {
  if (as === "select") {
    return (
      <Select ref={ref} {...props}>
        {children}
      </Select>
    );
  }
  return <Input ref={ref} {...props} />;
});

export default FormField;