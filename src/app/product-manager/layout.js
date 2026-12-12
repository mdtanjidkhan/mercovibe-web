import DashboardLayout from "@/components/dashboard/DashboardLayout";

export const metadata = { title: "Product Manager | Mercovibe" };

export default function ProductManagerLayout({ children }) {
  return <DashboardLayout role="product-manager">{children}</DashboardLayout>;
}