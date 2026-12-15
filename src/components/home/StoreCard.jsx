/* eslint-disable @next/next/no-img-element */
import { Store } from "lucide-react";
import { READY } from "@/config/site";
import { cldUrl } from "@/lib/cloudinary";
import Badge from "@/components/ui/Badge";
import MaybeLink from "@/components/ui/MaybeLink";

export default function StoreCard({ store }) {
  return (
    <MaybeLink
      href={`/store/${store.slug}`}
      ready={READY.shopPages}
      className="flex items-center gap-4 rounded-xl border border-line bg-white p-4 shadow-card"
    >
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface text-ink/30">
        {store.logoUrl ? (
          <img
            src={cldUrl(store.logoUrl, 200)}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <Store className="h-7 w-7" />
        )}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="truncate font-semibold text-navy">{store.name}</h3>
          {store.ownerType === "platform" && <Badge variant="info">Official</Badge>}
        </div>
        {store.description && (
          <p className="mt-1 line-clamp-2 text-sm text-ink/70">{store.description}</p>
        )}
      </div>
    </MaybeLink>
  );
}