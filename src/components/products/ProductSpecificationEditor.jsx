"use client";

import { Plus, X } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

export default function ProductSpecificationEditor({ value, onChange, errors, max = 20 }) {
  const set = (i, changes) =>
    onChange(value.map((s, idx) => (idx === i ? { ...s, ...changes } : s)));

  return (
    <div className="space-y-3">
      {value.length === 0 && (
        <p className="text-sm text-ink/70">
          Add details such as Material, Weight or Warranty.
        </p>
      )}
      {value.map((spec, i) => (
        <div key={i} className="grid grid-cols-[1fr_auto] items-start gap-2 sm:grid-cols-[1fr_2fr_auto]">
          <Input
            aria-label={`Specification ${i + 1} name`}
            placeholder="Name, e.g. Material"
            value={spec.key}
            onChange={(e) => set(i, { key: e.target.value })}
            error={errors?.[i]?.key?.message}
          />
          <Button
            variant="ghost"
            size="icon"
            className="sm:order-last"
            aria-label={`Remove specification ${i + 1}`}
            onClick={() => onChange(value.filter((_, idx) => idx !== i))}
          >
            <X className="h-4 w-4" />
          </Button>
          <div className="col-span-2 sm:col-span-1">
            <Input
              aria-label={`Specification ${i + 1} value`}
              placeholder="Value, e.g. 100% Cotton"
              value={spec.value}
              onChange={(e) => set(i, { value: e.target.value })}
              error={errors?.[i]?.value?.message}
            />
          </div>
        </div>
      ))}
      <Button
        variant="outline"
        size="sm"
        disabled={value.length >= max}
        onClick={() => onChange([...value, { key: "", value: "" }])}
      >
        <Plus className="h-4 w-4" /> Add specification
      </Button>
    </div>
  );
}