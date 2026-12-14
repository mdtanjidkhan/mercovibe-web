"use client";

import { useEffect, useRef } from "react";
import { Copy, Plus, Trash2, X } from "lucide-react";
import { OPTION_NAMES } from "@/config/productOptions";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import ProductImageUploader from "./ProductImageUploader";

const uid = () => Math.random().toString(36).slice(2, 10);

export const newVariant = () => ({
  key: uid(),
  options: [{ name: "Color", value: "" }],
  sku: "",
  price: "",
  discountType: "none",
  discountValue: "",
  stock: 0,
  images: [],
});

const errMsg = (e) => e?.message || e?.root?.message;

export default function ProductVariantEditor({ value, onChange, errors }) {
  // ছবি আপলোড চলার সময় অন্য ঘরে লেখা হারিয়ে না যেতে সর্বশেষ তালিকা ref এ রাখা হয়
  const latest = useRef(value);
  useEffect(() => {
    latest.current = value;
  }, [value]);

  const commit = (next) => {
    latest.current = next;
    onChange(next);
  };
  const patch = (key, changes) =>
    commit(latest.current.map((v) => (v.key === key ? { ...v, ...changes } : v)));
  const add = () => commit([...latest.current, newVariant()]);
  const remove = (key) => commit(latest.current.filter((v) => v.key !== key));
  const duplicate = (variant) =>
    commit([
      ...latest.current,
      {
        ...variant,
        key: uid(),
        id: undefined,
        sku: "",
        images: [],
        options: variant.options.map((o) => ({ ...o })),
      },
    ]);

  return (
    <div className="space-y-4">
      {value.length === 0 && (
        <p className="text-sm text-ink/70">
          No variants yet. If this product has only one version, you do not need any.
        </p>
      )}

      {value.map((variant, index) => {
        const e = errors?.[index];
        const usedNames = variant.options.map((o) => o.name);
        const nextName = OPTION_NAMES.find((n) => !usedNames.includes(n));
        const setOption = (i, changes) =>
          patch(variant.key, {
            options: variant.options.map((o, idx) => (idx === i ? { ...o, ...changes } : o)),
          });

        return (
          <div key={variant.key} className="space-y-4 rounded-xl border border-line p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-medium text-navy">Variant {index + 1}</p>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Duplicate variant ${index + 1}`}
                  title="Duplicate (SKU and images are not copied)"
                  onClick={() => duplicate(variant)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove variant ${index + 1}`}
                  className="text-danger hover:bg-danger/10"
                  onClick={() => remove(variant.key)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-ink">Options</p>
              {variant.options.map((opt, i) => (
                <div key={i} className="flex items-start gap-2">
                  <div className="w-32 shrink-0 sm:w-40">
                    <Select
                      aria-label="Option type"
                      value={opt.name}
                      onChange={(ev) => setOption(i, { name: ev.target.value })}
                    >
                      {OPTION_NAMES.map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </Select>
                  </div>
                  <div className="flex-1">
                    <Input
                      aria-label={`${opt.name} value`}
                      placeholder="e.g. Black"
                      value={opt.value}
                      onChange={(ev) => setOption(i, { value: ev.target.value })}
                      error={e?.options?.[i]?.value?.message}
                    />
                  </div>
                  {variant.options.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Remove option"
                      onClick={() =>
                        patch(variant.key, {
                          options: variant.options.filter((_, idx) => idx !== i),
                        })
                      }
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
              {variant.options.length < 3 && nextName && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    patch(variant.key, {
                      options: [...variant.options, { name: nextName, value: "" }],
                    })
                  }
                >
                  <Plus className="h-4 w-4" /> Add option
                </Button>
              )}
              {errMsg(e?.options) && <p className="text-sm text-danger">{errMsg(e.options)}</p>}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="SKU"
                value={variant.sku}
                onChange={(ev) => patch(variant.key, { sku: ev.target.value })}
                error={e?.sku?.message}
              />
              <Input
                label="Stock"
                type="number"
                min={0}
                value={variant.stock}
                onChange={(ev) => patch(variant.key, { stock: ev.target.value })}
                error={e?.stock?.message}
              />
              <Input
                label="Price (USD)"
                inputMode="decimal"
                placeholder="19.99"
                value={variant.price}
                onChange={(ev) => patch(variant.key, { price: ev.target.value })}
                error={e?.price?.message}
              />
              <Select
                label="Discount"
                value={variant.discountType}
                onChange={(ev) => patch(variant.key, { discountType: ev.target.value })}
              >
                <option value="none">No discount</option>
                <option value="percent">Percentage (%)</option>
                <option value="fixed">Fixed amount (USD)</option>
              </Select>
              {variant.discountType !== "none" && (
                <Input
                  label={variant.discountType === "percent" ? "Discount (%)" : "Discount amount (USD)"}
                  inputMode="decimal"
                  value={variant.discountValue}
                  onChange={(ev) => patch(variant.key, { discountValue: ev.target.value })}
                  error={e?.discountValue?.message}
                />
              )}
            </div>

            <div>
              <p className="mb-2 text-sm font-medium text-ink">Images for this variant</p>
              <ProductImageUploader
                max={4}
                value={variant.images}
                onChange={(images) => patch(variant.key, { images })}
                error={errMsg(e?.images)}
              />
            </div>
          </div>
        );
      })}

      <Button variant="outline" onClick={add} disabled={value.length >= 50}>
        <Plus className="h-4 w-4" /> Add variant
      </Button>
    </div>
  );
}