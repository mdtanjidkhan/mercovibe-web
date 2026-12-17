import { Suspense } from "react";
import CategoryPageContent from "@/components/shop/CategoryPageContent";

async function Content({ params }) {
  const { slug } = await params;
  return <CategoryPageContent slug={slug} />;
}

export default function CategoryPage({ params }) {
  return (
    <Suspense>
      <Content params={params} />
    </Suspense>
  );
}