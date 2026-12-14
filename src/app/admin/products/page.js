import ProductManager from "@/components/products/ProductManager";

export default function AdminProductsPage() {
  return (
    <ProductManager
      title="Products"
      addHref="/admin/products/new"
      editBase="/admin/products"
    />
  );
}