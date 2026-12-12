import DashboardLayout from "@/components/dashboard/DashboardLayout";

export const metadata = { title: "Admin | Mercovibe" };

export default function AdminLayout({ children }) {
  return <DashboardLayout role="admin">{children}</DashboardLayout>;
}