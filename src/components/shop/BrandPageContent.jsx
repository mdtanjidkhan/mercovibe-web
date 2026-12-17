/* eslint-disable @next/next/no-img-element */
"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { cldUrl } from "@/lib/cloudinary";
import Container from "@/components/layout/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";
import ProductListing from "./ProductListing";
import NotFoundBlock from "./NotFoundBlock";

export default function BrandPageContent({ slug }) {
  const { data: brand, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["storefront", "brand", slug],
    queryFn: () => apiFetch(`/storefront/brands/${slug}`),
  });

  if (isLoading) {
    return (
      <Container className="space-y-4 py-6">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-64 w-full" />
      </Container>
    );
  }
  if (isError) {
    return error.status === 404 ? (
      <NotFoundBlock
        title="Brand not found"
        description="This brand does not exist or is not available."
      />
    ) : (
      <Container className="py-10">
        <ErrorState description={error.message} onRetry={() => refetch()} />
      </Container>
    );
  }

  return (
    <Container className="space-y-5 py-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: brand.name }]} />

      <div className="flex items-center gap-4">
        {brand.logoUrl && (
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-line bg-white p-2">
            <img
              src={cldUrl(brand.logoUrl, 200)}
              alt=""
              className="max-h-full max-w-full object-contain"
            />
          </div>
        )}
        <div>
          <h1 className="text-2xl font-semibold text-navy md:text-3xl">{brand.name}</h1>
          {brand.description && <p className="mt-1 max-w-2xl text-ink/70">{brand.description}</p>}
          {brand.website && (
            <a
              href={brand.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-sm text-accent hover:underline"
            >
              Visit website
            </a>
          )}
        </div>
      </div>

      <ProductListing fixed={{ brand: slug }} hideBrandFilter />
    </Container>
  );
}