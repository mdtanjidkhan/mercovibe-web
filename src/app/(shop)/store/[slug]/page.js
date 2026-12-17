import { Suspense } from "react";
import StorePageContent from "@/components/shop/StorePageContent";

async function Content({ params }) {
  const { slug } = await params;
  return <StorePageContent slug={slug} />;
}

export default function StorePage({ params }) {
  return (
    <Suspense>
      <Content params={params} />
    </Suspense>
  );
}