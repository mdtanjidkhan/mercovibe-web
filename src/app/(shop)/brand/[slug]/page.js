import { Suspense } from "react";
import BrandPageContent from "@/components/shop/BrandPageContent";

async function Content({ params }) {
  const { slug } = await params;
  return <BrandPageContent slug={slug} />;
}

export default function BrandPage({ params }) {
  return (
    <Suspense>
      <Content params={params} />
    </Suspense>
  );
}