"use client";

import Drawer from "@/components/ui/Drawer";
import { SITE_NAME } from "@/config/site";
import SidebarNav from "./SidebarNav";

export default function DashboardMobileDrawer({ open, onOpenChange, items, user, title }) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange} side="left" title={`${SITE_NAME} · ${title}`}>
      <SidebarNav items={items} user={user} onNavigate={() => onOpenChange(false)} />
    </Drawer>
  );
}