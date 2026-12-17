"use client";

import { useEffect, useState } from "react";
import { fromCents } from "@/lib/money";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

const moneyRe = /^\d{1,7}(\.\d{1,2})?$/;

function Section({ title, children }) {
  return (
    <fieldset className="border-b border-line py-4 first:pt-0 last:border-b-0">
      <legend className="mb-2 text-sm font-semibold text-navy">{title}</legend>
      {children}
    </fieldset>
  );
}

function CheckRow({ checked, onChange, label, count }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink">
      <input type="checkbox" className="h-4 w-4 shrink-0" checked={checked} onChange={onChange} />
      <span className="flex-1 truncate">{label}</span>
      {count !== undefined && <span className="text-xs text-ink/50">{count}</span>}
    </label>
  );
}

function RadioRow({ checked, onChange, label, indent = false }) {
  return (
    <label
      className={`flex min-h-11 cursor-pointer items-center gap-2 text-sm text-ink ${indent ? "pl-5" : ""}`}
    >
      <input
        type="radio"
        name="category-filter"
        className="h-4 w-4 shrink-0"
        checked={checked}
        onChange={onChange}
      />
      <span className="flex-1 truncate">{label}</span>
    </label>
  );
}

export default function ProductFilters({
  params,
  update,
  facets,
  categories = [],
  showCategoryFilter,
  hideBrandFilter,
  hideOnSaleFilter,
  activeCount,
}) {
  const [min, setMin] = useState(params.min);
  const [max, setMax] = useState(params.max);
  const [priceError, setPriceError] = useState("");

  useEffect(() => {
    setMin(params.min);
    setMax(params.max);
    setPriceError("");
  }, [params.min, params.max]);

  const applyPrice = () => {
    if ((min && !moneyRe.test(min)) || (max && !moneyRe.test(max))) {
      setPriceError("Enter valid amounts, e.g. 10 or 10.50");
      return;
    }
    if (min && max && Number(min) > Number(max)) {
      setPriceError("Minimum cannot be more than maximum");
      return;
    }
    setPriceError("");
    update({ min, max });
  };

  const tops = categories.filter((c) => !c.parentId);
  const subsOf = (id) => categories.filter((c) => c.parentId === id);

  const facetBrands = facets?.brands ?? [];
  // URL এ বাছা brand এ এখন কোনো product না থাকলেও যেন তালিকায় থাকে, না হলে বাদ দেওয়া যাবে না
  const missing = params.brands
    .filter((slug) => !facetBrands.some((b) => b.slug === slug))
    .map((slug) => ({ slug, name: slug, count: 0 }));
  const brandRows = [...facetBrands, ...missing];

  const toggleBrand = (slug) =>
    update({
      brands: params.brands.includes(slug)
        ? params.brands.filter((s) => s !== slug)
        : [...params.brands, slug],
    });

  const range = facets?.priceRange;

  return (
    <div>
      {showCategoryFilter && tops.length > 0 && (
        <Section title="Category">
          <div className="max-h-72 overflow-y-auto">
            <RadioRow
              checked={!params.category}
              onChange={() => update({ category: "" })}
              label="All categories"
            />
            {tops.map((top) => (
              <div key={top.id}>
                <RadioRow
                  checked={params.category === top.slug}
                  onChange={() => update({ category: top.slug })}
                  label={top.name}
                />
                {subsOf(top.id).map((sub) => (
                  <RadioRow
                    key={sub.id}
                    indent
                    checked={params.category === sub.slug}
                    onChange={() => update({ category: sub.slug })}
                    label={sub.name}
                  />
                ))}
              </div>
            ))}
          </div>
        </Section>
      )}

      {!hideBrandFilter && brandRows.length > 0 && (
        <Section title="Brand">
          <div className="max-h-60 overflow-y-auto">
            {brandRows.map((b) => (
              <CheckRow
                key={b.slug}
                checked={params.brands.includes(b.slug)}
                onChange={() => toggleBrand(b.slug)}
                label={b.name}
                count={b.count}
              />
            ))}
          </div>
        </Section>
      )}

      <Section title="Price (USD)">
        <div className="flex items-start gap-2">
          <Input
            aria-label="Minimum price"
            inputMode="decimal"
            placeholder={range ? `Min ${fromCents(range.minCents)}` : "Min"}
            value={min}
            onChange={(e) => setMin(e.target.value)}
          />
          <span className="flex h-11 items-center text-ink/50">–</span>
          <Input
            aria-label="Maximum price"
            inputMode="decimal"
            placeholder={range ? `Max ${fromCents(range.maxCents)}` : "Max"}
            value={max}
            onChange={(e) => setMax(e.target.value)}
          />
        </div>
        {priceError && <p className="mt-1 text-sm text-danger">{priceError}</p>}
        <Button variant="outline" size="sm" className="mt-2" onClick={applyPrice}>
          Apply
        </Button>
      </Section>

      <Section title="Availability">
        <CheckRow
          checked={params.inStock}
          onChange={() => update({ inStock: !params.inStock })}
          label="In stock only"
        />
        {!hideOnSaleFilter && (
          <CheckRow
            checked={params.onSale}
            onChange={() => update({ onSale: !params.onSale })}
            label="On sale only"
          />
        )}
      </Section>

      {activeCount > 0 && (
        <Button
          variant="ghost"
          size="sm"
          className="mt-2"
          onClick={() =>
            update({
              category: "",
              brands: [],
              min: "",
              max: "",
              inStock: false,
              onSale: false,
            })
          }
        >
          Clear all filters
        </Button>
      )}
    </div>
  );
}