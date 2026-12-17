"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { PackageSearch, SlidersHorizontal } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { SORT_OPTIONS, readParams, toApiQuery, writeParams } from "@/lib/shopParams";
import Button from "@/components/ui/Button";
import Drawer from "@/components/ui/Drawer";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Pagination from "@/components/ui/Pagination";
import Select from "@/components/ui/Select";
import ProductGrid, { ProductGridSkeleton } from "@/components/home/ProductGrid";
import ProductFilters from "./ProductFilters";

const PAGE_SIZE = 12;

// fixed: পেজ নিজে যা ঠিক করে দেয়: { category?, brand?, store?, onSale? }
export default function ProductListing({
  fixed = {},
  defaultSort = "newest",
  showCategoryFilter = true,
  hideBrandFilter = false,
  hideOnSaleFilter = false,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [sheetOpen, setSheetOpen] = useState(false);

  const params = readParams(searchParams, defaultSort);

  const go = (next, method = "replace") => {
    const qs = writeParams(next, defaultSort);
    router[method](qs ? `${pathname}?${qs}` : pathname, { scroll: method === "push" });
  };
  // filter বদলালে সবসময় প্রথম পেজে ফেরা
  const update = (changes) => go({ ...params, ...changes, page: 1 });
  const setPage = (page) => go({ ...params, page }, "push");

  const apiQuery = toApiQuery(params, fixed, PAGE_SIZE);
  const { data, isLoading, isFetching, isError, error, refetch } = useQuery({
    queryKey: ["storefront", "products", apiQuery],
    queryFn: () => apiFetch("/storefront/products", { query: apiQuery }),
    placeholderData: keepPreviousData,
  });

  const categories = useQuery({
    queryKey: ["categories", "public"],
    queryFn: () => apiFetch("/categories"),
    enabled: showCategoryFilter,
  });

  const activeCount =
    params.brands.length * (hideBrandFilter ? 0 : 1) +
    (params.min || params.max ? 1 : 0) +
    (params.inStock ? 1 : 0) +
    (params.onSale && !hideOnSaleFilter ? 1 : 0) +
    (params.category && showCategoryFilter ? 1 : 0);

  const clearAll = () =>
    update({ category: "", brands: [], min: "", max: "", inStock: false, onSale: false });

  const filtersProps = {
    params,
    update,
    facets: data?.facets,
    categories: categories.data ?? [],
    showCategoryFilter,
    hideBrandFilter,
    hideOnSaleFilter,
    activeCount,
  };

  const total = data?.pagination.total ?? 0;
  const sortSelect = (
    <Select
      aria-label="Sort by"
      value={params.sort}
      onChange={(e) => update({ sort: e.target.value })}
    >
      {SORT_OPTIONS.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </Select>
  );

  return (
    <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-8">
      <aside className="hidden lg:block" aria-label="Filters">
        <ProductFilters {...filtersProps} />
      </aside>

      <div className="min-w-0">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-ink/70">
            {data ? `${total} ${total === 1 ? "product" : "products"}` : "\u00A0"}
          </p>

          <div className="flex items-center gap-2">
            <div className="hidden w-52 lg:block">{sortSelect}</div>
            <Button variant="outline" className="lg:hidden" onClick={() => setSheetOpen(true)}>
              <SlidersHorizontal className="h-4 w-4" />
              Filters and sort
              {activeCount > 0 && (
                <span className="rounded-full bg-accent px-1.5 text-xs text-white">
                  {activeCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        {isLoading ? (
          <ProductGridSkeleton count={PAGE_SIZE} withSidebar />
        ) : isError ? (
          <ErrorState
            title="Could not load products"
            description={error.message}
            onRetry={() => refetch()}
          />
        ) : data.items.length === 0 ? (
          <EmptyState
            icon={PackageSearch}
            title="No products found"
            description="Try changing or removing some filters."
            action={
              activeCount > 0 ? (
                <Button variant="outline" onClick={clearAll}>
                  Clear all filters
                </Button>
              ) : null
            }
          />
        ) : (
          <div className={isFetching ? "opacity-60 transition-opacity" : "transition-opacity"}>
            <ProductGrid products={data.items} withSidebar />
            <div className="mt-8">
              <Pagination
                page={params.page}
                totalPages={data.pagination.totalPages}
                onPageChange={setPage}
              />
            </div>
          </div>
        )}
      </div>

      {/* মোবাইলে নিচ থেকে ওঠা sheet (Filter ও Sort দুটোই) */}
      <Drawer open={sheetOpen} onOpenChange={setSheetOpen} side="bottom" title="Filters and sort">
        <div className="space-y-4 pb-2">
          <div>
            <p className="mb-1.5 text-sm font-semibold text-navy">Sort by</p>
            {sortSelect}
          </div>
          <ProductFilters {...filtersProps} />
          <Button fullWidth onClick={() => setSheetOpen(false)}>
            {data ? `Show ${total} ${total === 1 ? "product" : "products"}` : "Done"}
          </Button>
        </div>
      </Drawer>
    </div>
  );
}