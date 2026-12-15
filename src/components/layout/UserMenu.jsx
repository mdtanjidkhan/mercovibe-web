"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LayoutDashboard, LogOut } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getRoleHome } from "@/lib/roles";
import Button from "@/components/ui/Button";
import Dropdown from "@/components/ui/Dropdown";
import Skeleton from "@/components/ui/Skeleton";

export default function UserMenu() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <Skeleton className="h-11 w-24" />;

  if (!session) {
    return (
      <div className="flex items-center gap-1">
        <Link
          href="/login"
          className="inline-flex h-11 items-center rounded-lg px-3 text-sm font-medium text-navy hover:bg-surface"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="hidden h-11 items-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent/90 sm:inline-flex"
        >
          Sign up
        </Link>
      </div>
    );
  }

  const user = session.user;
  const initial = user.name?.trim()?.[0]?.toUpperCase() || "U";

  const logout = async () => {
    await authClient.signOut();
    router.push("/");
  };

  return (
    <Dropdown
      trigger={
        <Button variant="ghost" aria-label="Account menu" className="gap-2 px-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy text-sm text-white">
            {initial}
          </span>
          <span className="hidden max-w-32 truncate lg:inline">{user.name}</span>
        </Button>
      }
      items={[
        { label: "My dashboard", icon: LayoutDashboard, href: getRoleHome(user.role) },
        { separator: true },
        { label: "Logout", icon: LogOut, danger: true, onSelect: logout },
      ]}
    />
  );
}