"use client";

import { useQuery } from "@tanstack/react-query";
import { LayoutGrid, PackageOpen, Tag } from "lucide-react";
import { apiFetch } from "@/lib/api";
import Skeleton from "@/components/ui/Skeleton";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import HomeSection from "./HomeSection";
import CategoryCard from "./CategoryCard";
import ProductGrid, { ProductGridSkeleton } from "./ProductGrid";
import StoreCard from "./StoreCard";
import BrandCard from "./BrandCard";
import BenefitsSection from "./BenefitsSection";

function Boundary({ query, skeleton, isEmpty, empty, children }) {
  if (query.isLoading) return skeleton;
  if (query.isError) {
    return <ErrorState description={query.error.message} onRetry={() => query.refetch()} />;
  }
  if (isEmpty) return empty;
  return children;
}

const tileGrid = "grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6";

export default function HomeSections() {
  const categories = useQuery({
    queryKey: ["categories", "public"],
    queryFn: () => apiFetch("/categories"),
  });
  const brands = useQuery({
    queryKey: ["brands", "public"],
    queryFn: () => apiFetch("/brands"),
  });
  const home = useQuery({
    queryKey: ["storefront", "home"],
    queryFn: () => apiFetch("/storefront/home"),
  });

  const topCategories = (categories.data ?? []).filter((c) => !c.parentId);
  const deals = home.data?.deals ?? [];
  const newArrivals = home.data?.newArrivals ?? [];
  const stores = home.data?.stores ?? [];
  const brandList = brands.data ?? [];

  return (
    <>
      <HomeSection id="categories" title="Shop by category">
        <Boundary
          query={categories}
          skeleton={
            <div className={tileGrid}>
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square w-full" />
              ))}
            </div>
          }
          isEmpty={topCategories.length === 0}
          empty={
            <EmptyState
              icon={LayoutGrid}
              title="No categories yet"
              description="Categories will appear here once they are added."
            />
          }
        >
          <div className={tileGrid}>
            {topCategories.map((c) => (
              <CategoryCard key={c.id} category={c} />
            ))}
          </div>
        </Boundary>
      </HomeSection>

      <HomeSection id="deals" title="Today's deals">
        <Boundary
          query={home}
          skeleton={<ProductGridSkeleton />}
          isEmpty={deals.length === 0}
          empty={
            <EmptyState
              icon={Tag}
              title="No deals right now"
              description="Discounted products will appear here."
            />
          }
        >
          <ProductGrid products={deals} />
        </Boundary>
      </HomeSection>

      <HomeSection id="new-arrivals" title="New arrivals">
        <Boundary
          query={home}
          skeleton={<ProductGridSkeleton />}
          isEmpty={newArrivals.length === 0}
          empty={
            <EmptyState
              icon={PackageOpen}
              title="No products yet"
              description="New products will appear here."
            />
          }
        >
          <ProductGrid products={newArrivals} />
        </Boundary>
      </HomeSection>

      {(home.isLoading || stores.length > 0) && (
        <HomeSection id="stores" title="Featured stores">
          <Boundary
            query={home}
            skeleton={
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                <Skeleton className="h-24 w-full" />
              </div>
            }
            isEmpty={false}
          >
            <div className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
              {stores.map((s) => (
                <StoreCard key={s.id} store={s} />
              ))}
            </div>
          </Boundary>
        </HomeSection>
      )}

      {(brands.isLoading || brandList.length > 0) && (
        <HomeSection id="brands" title="Shop by brand">
          <Boundary
            query={brands}
            skeleton={
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-24 w-full" />
                ))}
              </div>
            }
            isEmpty={false}
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {brandList.map((b) => (
                <BrandCard key={b.id} brand={b} />
              ))}
            </div>
          </Boundary>
        </HomeSection>
      )}

      <BenefitsSection />
    </>
  );
}