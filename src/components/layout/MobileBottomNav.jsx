"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, House, LayoutGrid, ShoppingCart, User } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { getRoleHome } from "@/lib/roles";
import { READY } from "@/config/site";
import { cn } from "@/lib/cn";

const tab = "flex h-16 flex-1 flex-col items-center justify-center gap-0.5 text-xs";

function Tab({ href, label, icon: Icon, ready = true, active = false }) {
  if (!ready) {
    return (
      <span aria-disabled="true" className={cn(tab, "cursor-not-allowed text-ink/30")}>
        <Icon className="h-5 w-5" />
        {label}
      </span>
    );
  }
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(tab, active ? "font-medium text-accent" : "text-ink/70")}
    >
      <Icon className="h-5 w-5" />
      {label}
    </Link>
  );
}

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { data: session } = authClient.useSession();

  const accountHref = session ? getRoleHome(session.user.role) : "/login";
  const accountActive =
    Boolean(session) && (pathname === accountHref || pathname.startsWith(`${accountHref}/`));

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <Tab href="/" label="Home" icon={House} active={pathname === "/"} />
      {/* <Tab href="/#categories" label="Categories" icon={LayoutGrid} /> */}
            <Tab
        href="/categories"
        label="Categories"
        icon={LayoutGrid}
        active={pathname.startsWith("/categor")}
      />
      <Tab href="/account/wishlist" label="Wishlist" icon={Heart} ready={READY.wishlist} />
      <Tab href="/cart" label="Cart" icon={ShoppingCart} ready={READY.cart} />
      <Tab
        href={accountHref}
        label={session ? "Account" : "Login"}
        icon={User}
        active={accountActive}
      />
    </nav>
  );
}