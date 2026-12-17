import { toCents } from "@/lib/money";

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "discount", label: "Biggest discount" },
];

const SORTS = SORT_OPTIONS.map((o) => o.value);
const moneyRe = /^\d{1,7}(\.\d{1,2})?$/;
const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// URL এর ?query থেকে filter এর অবস্থা পড়া (ভুল মান বাদ যায়)
export function readParams(sp, defaultSort = "newest") {
  const sort = sp.get("sort");
  const min = sp.get("min") || "";
  const max = sp.get("max") || "";
  const page = Number(sp.get("page"));
  const category = sp.get("category") || "";

  return {
    q: (sp.get("q") || "").trim().slice(0, 100),
    category: slugRe.test(category) ? category : "",
    brands: (sp.get("brand") || "")
      .split(",")
      .filter((s) => slugRe.test(s))
      .slice(0, 20),
    min: moneyRe.test(min) ? min : "",
    max: moneyRe.test(max) ? max : "",
    inStock: sp.get("inStock") === "1",
    onSale: sp.get("onSale") === "1",
    sort: SORTS.includes(sort) ? sort : defaultSort,
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

// filter এর অবস্থা থেকে URL এর ?query বানানো (ডিফল্ট মান লেখা হয় না)
export function writeParams(p, defaultSort = "newest") {
  const sp = new URLSearchParams();
  if (p.q) sp.set("q", p.q);
  if (p.category) sp.set("category", p.category);
  if (p.brands.length) sp.set("brand", p.brands.join(","));
  if (p.min) sp.set("min", p.min);
  if (p.max) sp.set("max", p.max);
  if (p.inStock) sp.set("inStock", "1");
  if (p.onSale) sp.set("onSale", "1");
  if (p.sort !== defaultSort) sp.set("sort", p.sort);
  if (p.page > 1) sp.set("page", String(p.page));
  return sp.toString();
}

// Backend এর API এর জন্য query। fixed = পেজ নিজে যা ঠিক করে দেয় (যেমন Category পেজে category)
export function toApiQuery(p, fixed = {}, limit = 12) {
  const brands = fixed.brand ? [fixed.brand] : p.brands;
  return {
    page: p.page,
    limit,
    q: p.q || undefined,
    category: fixed.category || p.category || undefined,
    store: fixed.store || undefined,
    brand: brands.length ? brands.join(",") : undefined,
    minPrice: p.min ? toCents(p.min) : undefined,
    maxPrice: p.max ? toCents(p.max) : undefined,
    inStock: p.inStock ? "true" : undefined,
    onSale: fixed.onSale || p.onSale ? "true" : undefined,
    sort: p.sort,
  };
}