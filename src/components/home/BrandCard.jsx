/* eslint-disable @next/next/no-img-element */
import { READY } from "@/config/site";
import { cldUrl } from "@/lib/cloudinary";
import MaybeLink from "@/components/ui/MaybeLink";

export default function BrandCard({ brand }) {
  return (
    <MaybeLink
      href={`/brand/${brand.slug}`}
      ready={READY.shopPages}
      className="flex h-24 items-center justify-center rounded-xl border border-line bg-white p-3 shadow-card"
    >
      {brand.logoUrl ? (
        <img
          src={cldUrl(brand.logoUrl, 240)}
          alt={brand.name}
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        <span className="text-center font-semibold text-navy">{brand.name}</span>
      )}
    </MaybeLink>
  );
}