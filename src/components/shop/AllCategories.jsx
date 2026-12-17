/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { LayoutGrid } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { cldUrl } from "@/lib/cloudinary";
import Container from "@/components/layout/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";

export default function AllCategories() {
  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["categories", "public"],
    queryFn: () => apiFetch("/categories"),
  });

  const all = data ?? [];
  const tops = all.filter((c) => !c.parentId);

  return (
    <Container className="space-y-4 py-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Categories" }]} />
      <h1 className="text-2xl font-semibold text-navy md:text-3xl">All categories</h1>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState description={error.message} onRetry={() => refetch()} />
      ) : tops.length === 0 ? (
        <EmptyState icon={LayoutGrid} title="No categories yet" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tops.map((top) => {
            const subs = all.filter((c) => c.parentId === top.id);
            return (
              <Card key={top.id}>
                <Link href={`/category/${top.slug}`} className="flex items-center gap-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface text-ink/30">
                    {top.imageUrl ? (
                      <img
                        src={cldUrl(top.imageUrl, 200)}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <LayoutGrid className="h-6 w-6" />
                    )}
                  </div>
                  <span className="font-semibold text-navy hover:text-accent">{top.name}</span>
                </Link>
                {subs.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {subs.map((s) => (
                      <li key={s.id}>
                        <Link
                          href={`/category/${s.slug}`}
                          className="inline-flex h-11 items-center rounded-full border border-line px-3 text-sm text-ink hover:border-accent"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </Container>
  );
}