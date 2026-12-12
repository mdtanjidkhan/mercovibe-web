"use client";

import { Store, PackagePlus, Clock, CircleCheck, Ban, Activity } from "lucide-react";
import DashboardStats from "@/components/dashboard/DashboardStats";
import Card, { CardHeader } from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";

const stats = [
  { label: "Official Store Products", icon: Store },
  { label: "Products Created", icon: PackagePlus },
  { label: "Pending Approvals", icon: Clock },
  { label: "Approved Products", icon: CircleCheck },
  { label: "Rejected Products", icon: Ban },
];

export default function ProductManagerOverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-navy">Overview</h1>
      <DashboardStats items={stats} />
      <Card>
        <CardHeader title="Recent Activities" />
        <EmptyState
          icon={Activity}
          title="No activity yet"
          description="Your recent product actions will be listed here."
        />
      </Card>
    </div>
  );
}