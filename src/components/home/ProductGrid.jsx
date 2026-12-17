import Skeleton from "@/components/ui/Skeleton";
import ProductCard from "./ProductCard";

const BASE = "grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4";
const gridClass = (withSidebar) => `${BASE} ${withSidebar ? "xl:grid-cols-4" : "lg:grid-cols-4"}`;

export default function ProductGrid({ products, withSidebar = false }) {
  return (
    <div className={gridClass(withSidebar)}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 8, withSidebar = false }) {
  return (
    <div className={gridClass(withSidebar)}>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="aspect-[3/4] w-full" />
      ))}
    </div>
  );
}