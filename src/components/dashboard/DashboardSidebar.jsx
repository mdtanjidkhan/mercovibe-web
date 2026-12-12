import Link from "next/link";
import { SITE_NAME } from "@/config/site";
import Badge from "@/components/ui/Badge";
import SidebarNav from "./SidebarNav";

export default function DashboardSidebar({ items, user, title }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-line bg-white lg:flex">
      <div className="flex h-16 shrink-0 items-center border-b border-line px-5">
        <Link href="/" className="text-lg font-bold text-navy">
          {SITE_NAME}
        </Link>
        <Badge variant="info" className="ml-2">
          {title}
        </Badge>
      </div>
      <div className="flex-1 overflow-y-auto p-3">
        <SidebarNav items={items} user={user} />
      </div>
    </aside>
  );
}