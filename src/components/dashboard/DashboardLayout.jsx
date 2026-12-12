"use client";

import { useState } from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { authClient } from "@/lib/auth-client";
import { DASHBOARDS } from "@/config/dashboardNav";
import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "./DashboardHeader";
import DashboardMobileDrawer from "./DashboardMobileDrawer";

function Shell({ config, children }) {
  const { data: session } = authClient.useSession();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const user = session.user;

  return (
    <div className="min-h-screen bg-surface">
      <DashboardSidebar items={config.nav} user={user} title={config.title} />
      <DashboardMobileDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        items={config.nav}
        user={user}
        title={config.title}
      />
      <div className="lg:pl-64">
        <DashboardHeader user={user} onMenuClick={() => setDrawerOpen(true)} />
        <main className="mx-auto max-w-7xl p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

// role = "admin" | "product-manager" | "seller" | "account"
export default function DashboardLayout({ role, children }) {
  const config = DASHBOARDS[role];

  return (
    <ProtectedRoute allowedRoles={config.allowedRoles}>
      <Shell config={config}>{children}</Shell>
    </ProtectedRoute>
  );
}