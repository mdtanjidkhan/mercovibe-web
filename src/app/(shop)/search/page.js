import { Suspense } from "react";
import SearchResultsContent from "@/components/shop/SearchResultsContent";
import { SITE_NAME } from "@/config/site";

export const metadata = { title: `Search | ${SITE_NAME}` };

export default function SearchPage() {
  return (
    <Suspense>
      <SearchResultsContent />
    </Suspense>
  );
}