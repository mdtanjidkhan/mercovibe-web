"use client";

import { ShoppingBag, Truck, PackageCheck, Heart } from "lucide-react";
import DashboardStats from "@/components/dashboard/DashboardStats";
import Card, { CardHeader } from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";

const stats = [
  { label: "Total Orders", icon: ShoppingBag },
  { label: "Active Orders", icon: Truck },
  { label: "Delivered Orders", icon: PackageCheck },
  { label: "Wishlist Items", icon: Heart },
];

export default function AccountOverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-navy">Overview</h1>
      <DashboardStats items={stats} />
      <Card>
        <CardHeader title="Recent Orders" />
        <EmptyState
          icon={ShoppingBag}
          title="No orders yet"
          description="Orders you place will show up here."
        />
      </Card>
    </div>
  );
}