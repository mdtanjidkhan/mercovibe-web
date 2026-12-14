import { Suspense } from "react";
import ProductForm from "@/components/products/ProductForm";

async function EditContent({ params }) {
  const { id } = await params;
  return <ProductForm productId={id} listHref="/admin/products" />;
}

export default function AdminEditProductPage({ params }) {
  return (
    <Suspense>
      <EditContent params={params} />
    </Suspense>
  );
}