/* eslint-disable @next/next/no-img-element */
import { ImageOff } from "lucide-react";
import { READY } from "@/config/site";
import { cldUrl } from "@/lib/cloudinary";
import { formatMoney } from "@/lib/money";
import MaybeLink from "@/components/ui/MaybeLink";

export default function ProductCard({ product }) {
  const onSale = product.discountPercent > 0;

  return (
    <MaybeLink
      href={`/product/${product.slug}`}
      // ready={READY.shopPages}
     ready={READY.productPages}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card"
    >
              <div className="relative aspect-[4/5] shrink-0 overflow-hidden bg-surface">
        {product.image ? (
          <img
            src={cldUrl(product.image, 500)}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-ink/30">
            <ImageOff className="h-8 w-8" />
          </div>
        )}
        {onSale && (
          <span className="absolute left-2 top-2 rounded-full bg-[#B33A3A] px-2 py-0.5 text-xs font-semibold text-white">
            -{product.discountPercent}%
          </span>
        )}
        {!product.inStock && (
          <span className="absolute right-2 top-2 rounded-full bg-navy/85 px-2 py-0.5 text-xs text-white">
            Out of stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="truncate text-xs text-ink/60">{product.storeName}</p>
        {/* <h3 className="line-clamp-2 text-sm font-medium text-navy">{product.name}</h3> */}
        <h3 className="line-clamp-2 min-h-10 text-sm font-medium text-navy">{product.name}</h3>
        <div className="mt-auto pt-1">
          {product.hasVariants && <span className="mr-1 text-xs text-ink/60">From</span>}
          <span className="font-semibold text-navy">
            {formatMoney(product.salePriceCents, product.currency)}
          </span>
          {onSale && (
            <span className="ml-1.5 text-xs text-ink/50 line-through">
              {formatMoney(product.priceCents, product.currency)}
            </span>
          )}
        </div>
      </div>
    </MaybeLink>
  );
}