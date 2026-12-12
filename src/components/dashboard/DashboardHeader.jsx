"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, ExternalLink, LogOut, Menu } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { SITE_NAME } from "@/config/site";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";

export default function DashboardHeader({ user, onMenuClick }) {
  const router = useRouter();
  const initial = user.name?.trim()?.[0]?.toUpperCase() || "U";

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-white px-4 md:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        aria-label="Open menu"
        onClick={onMenuClick}
      >
        <Menu className="h-5 w-5" />
      </Button>
      <span className="font-bold text-navy lg:hidden">{SITE_NAME}</span>

      <div className="flex-1" />

      <Link
        href="/"
        className="hidden items-center gap-1.5 text-sm font-medium text-navy hover:text-accent md:inline-flex"
      >
        Visit store <ExternalLink className="h-4 w-4" />
      </Link>

      <Dropdown
        trigger={
          <Button variant="ghost" aria-label="Account menu" className="gap-2 px-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-sm text-white">
              {initial}
            </span>
            <span className="hidden max-w-40 truncate md:inline">{user.name}</span>
            <ChevronDown className="h-4 w-4" />
          </Button>
        }
        items={[{ label: "Logout", icon: LogOut, danger: true, onSelect: handleLogout }]}
      />
    </header>
  );
}