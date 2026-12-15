/* eslint-disable @next/next/no-img-element */
import { LayoutGrid } from "lucide-react";
import { READY } from "@/config/site";
import { cldUrl } from "@/lib/cloudinary";
import MaybeLink from "@/components/ui/MaybeLink";

export default function CategoryCard({ category }) {
  return (
    <MaybeLink
      href={`/category/${category.slug}`}
      ready={READY.shopPages}
      className="group flex flex-col items-center gap-2 rounded-xl border border-line bg-white p-3 text-center shadow-card transition-colors hover:border-accent"
    >
      <div className="aspect-square w-full overflow-hidden rounded-lg bg-surface">
        {category.imageUrl ? (
          <img
            src={cldUrl(category.imageUrl, 300)}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-ink/30">
            <LayoutGrid className="h-8 w-8" />
          </div>
        )}
      </div>
      <span className="line-clamp-2 text-sm font-medium text-navy">{category.name}</span>
    </MaybeLink>
  );
}