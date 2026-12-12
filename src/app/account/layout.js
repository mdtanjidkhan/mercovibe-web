import DashboardLayout from "@/components/dashboard/DashboardLayout";

export const metadata = { title: "My Account | Mercovibe" };

export default function AccountLayout({ children }) {
  return <DashboardLayout role="account">{children}</DashboardLayout>;
}