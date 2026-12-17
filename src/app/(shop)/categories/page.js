import AllCategories from "@/components/shop/AllCategories";
import { SITE_NAME } from "@/config/site";

export const metadata = { title: `Categories | ${SITE_NAME}` };

export default function CategoriesPage() {
  return <AllCategories />;
}