"use client";

import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import Container from "@/components/layout/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import EmptyState from "@/components/ui/EmptyState";
import ProductListing from "./ProductListing";

export default function SearchResultsContent() {
  const q = (useSearchParams().get("q") || "").trim().slice(0, 100);

  return (
    <Container className="space-y-4 py-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Search" }]} />
      {q ? (
        <>
          <h1 className="text-2xl font-semibold text-navy md:text-3xl">
            Results for &ldquo;{q}&rdquo;
          </h1>
          <ProductListing />
        </>
      ) : (
        <EmptyState
          icon={Search}
          title="Search for products"
          description="Type a product name or tag in the search box above."
        />
      )}
    </Container>
  );
}