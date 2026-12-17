/* eslint-disable @next/next/no-img-element */
"use client";

import { useQuery } from "@tanstack/react-query";
import { Store } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { cldUrl } from "@/lib/cloudinary";
import Container from "@/components/layout/Container";
import Badge from "@/components/ui/Badge";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";
import ProductListing from "./ProductListing";
import NotFoundBlock from "./NotFoundBlock";

export default function StorePageContent({ slug }) {
  const { data: store, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["storefront", "store", slug],
    queryFn: () => apiFetch(`/storefront/stores/${slug}`),
  });

  if (isLoading) {
    return (
      <Container className="space-y-4 py-6">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-64 w-full" />
      </Container>
    );
  }
  if (isError) {
    return error.status === 404 ? (
      <NotFoundBlock
        title="Store not found"
        description="This store does not exist or is not available."
      />
    ) : (
      <Container className="py-10">
        <ErrorState description={error.message} onRetry={() => refetch()} />
      </Container>
    );
  }

  return (
    <Container className="space-y-5 py-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: store.name }]} />

      {store.bannerUrl && (
        <div className="aspect-[4/1] w-full overflow-hidden rounded-xl bg-surface">
          <img
            src={cldUrl(store.bannerUrl, 1400)}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="flex items-center gap-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-white text-ink/30">
          {store.logoUrl ? (
            <img src={cldUrl(store.logoUrl, 200)} alt="" className="h-full w-full object-cover" />
          ) : (
            <Store className="h-8 w-8" />
          )}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold text-navy md:text-3xl">{store.name}</h1>
            {store.ownerType === "platform" && <Badge variant="info">Official</Badge>}
          </div>
          {store.description && <p className="mt-1 max-w-2xl text-ink/70">{store.description}</p>}
        </div>
      </div>

      <ProductListing fixed={{ store: slug }} />
    </Container>
  );
}