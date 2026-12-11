import TempDashboard from "@/components/dashboard/TempDashboard";

export default function AdminPage() {
  return <TempDashboard title="Admin Dashboard (temporary)" allowedRoles={["admin"]} />;
}