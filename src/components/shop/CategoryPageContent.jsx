"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import Container from "@/components/layout/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";
import ProductListing from "./ProductListing";
import NotFoundBlock from "./NotFoundBlock";

export default function CategoryPageContent({ slug }) {
  const { data: cat, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["storefront", "category", slug],
    queryFn: () => apiFetch(`/storefront/categories/${slug}`),
  });

  if (isLoading) {
    return (
      <Container className="space-y-4 py-6">
        <Skeleton className="h-5 w-64" />
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-64 w-full" />
      </Container>
    );
  }
  if (isError) {
    return error.status === 404 ? (
      <NotFoundBlock
        title="Category not found"
        description="This category does not exist or is not available."
      />
    ) : (
      <Container className="py-10">
        <ErrorState description={error.message} onRetry={() => refetch()} />
      </Container>
    );
  }

  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Categories", href: "/categories" },
    ...(cat.parent ? [{ label: cat.parent.name, href: `/category/${cat.parent.slug}` }] : []),
    { label: cat.name },
  ];

  return (
    <Container className="space-y-5 py-6">
      <Breadcrumb items={crumbs} />

      <div>
        <h1 className="text-2xl font-semibold text-navy md:text-3xl">{cat.name}</h1>
        {cat.description && <p className="mt-1 max-w-2xl text-ink/70">{cat.description}</p>}
        {cat.children.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {cat.children.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="inline-flex h-11 items-center rounded-full border border-line bg-white px-4 text-sm text-navy hover:border-accent"
              >
                {c.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      <ProductListing fixed={{ category: slug }} showCategoryFilter={false} />
    </Container>
  );
}