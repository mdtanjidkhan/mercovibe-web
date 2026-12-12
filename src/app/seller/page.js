"use client";

import {
  DollarSign, ShoppingCart, Package, Clock, CircleCheck, Ban,
  TrendingUp, Wallet, Landmark, Repeat, Gauge, Hourglass,
} from "lucide-react";
import DashboardStats from "@/components/dashboard/DashboardStats";

const stats = [
  { label: "Total Sales", icon: DollarSign },
  { label: "Total Orders", icon: ShoppingCart },
  { label: "Total Products", icon: Package },
  { label: "Pending Products", icon: Clock },
  { label: "Approved Products", icon: CircleCheck },
  { label: "Rejected Products", icon: Ban },
  { label: "Total Earnings", icon: TrendingUp },
  { label: "Available Balance", icon: Wallet },
  { label: "Pending Payouts", icon: Landmark },
  { label: "Active Subscription", icon: Repeat },
  { label: "Daily Posting Usage", icon: Gauge },
  { label: "Remaining Posting Limit", icon: Hourglass },
];

export default function SellerOverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-navy">Overview</h1>
      <DashboardStats items={stats} />
    </div>
  );
}