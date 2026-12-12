"use client";

import {
  DollarSign, ShoppingCart, Users, Store, Package, ClipboardList,
  Clock, Repeat, Wallet, TrendingUp,
} from "lucide-react";
import DashboardStats from "@/components/dashboard/DashboardStats";
import Card, { CardHeader } from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";

const stats = [
  { label: "Total Revenue", icon: DollarSign },
  { label: "Total Orders", icon: ShoppingCart },
  { label: "Total Customers", icon: Users },
  { label: "Total Sellers", icon: Store },
  { label: "Total Products", icon: Package },
  { label: "Pending Seller Applications", icon: ClipboardList },
  { label: "Pending Product Approvals", icon: Clock },
  { label: "Active Subscriptions", icon: Repeat },
  { label: "Pending Payouts", icon: Wallet },
];

export default function AdminOverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-navy">Overview</h1>
      <DashboardStats items={stats} />
      <Card>
        <CardHeader title="Sales Analytics" />
        <EmptyState
          icon={TrendingUp}
          title="No sales data yet"
          description="Charts will appear here once orders start coming in."
        />
      </Card>
    </div>
  );
}