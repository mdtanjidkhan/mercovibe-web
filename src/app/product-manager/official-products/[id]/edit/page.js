import { Suspense } from "react";
import ProductForm from "@/components/products/ProductForm";

async function EditContent({ params }) {
  const { id } = await params;
  return <ProductForm productId={id} listHref="/product-manager/official-products" />;
}

export default function PmEditProductPage({ params }) {
  return (
    <Suspense>
      <EditContent params={params} />
    </Suspense>
  );
}