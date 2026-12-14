import ProductManager from "@/components/products/ProductManager";

export default function PmOfficialProductsPage() {
  return (
    <ProductManager
      title="Official Store Products"
      addHref="/product-manager/add-product"
      editBase="/product-manager/official-products"
    />
  );
}