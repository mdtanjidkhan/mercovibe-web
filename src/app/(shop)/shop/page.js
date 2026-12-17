import { Suspense } from "react";
import Container from "@/components/layout/Container";
import Breadcrumb from "@/components/ui/Breadcrumb";
import ProductListing from "@/components/shop/ProductListing";
import { SITE_NAME } from "@/config/site";

export const metadata = { title: `Shop | ${SITE_NAME}` };

export default function ShopPage() {
  return (
    <Container className="space-y-4 py-6">
      <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Shop" }]} />
      <h1 className="text-2xl font-semibold text-navy md:text-3xl">Shop</h1>
      <Suspense>
        <ProductListing />
      </Suspense>
    </Container>
  );
}