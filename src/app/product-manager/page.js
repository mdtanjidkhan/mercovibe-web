import TempDashboard from "@/components/dashboard/TempDashboard";

export default function ProductManagerPage() {
  return (
    <TempDashboard
      title="Product Manager Dashboard (temporary)"
      allowedRoles={["product_manager"]}
    />
  );
}