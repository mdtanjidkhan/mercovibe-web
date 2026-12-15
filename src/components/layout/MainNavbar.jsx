import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { READY, SITE_NAME } from "@/config/site";
import { cn } from "@/lib/cn";
import Container from "./Container";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";

function IconSlot({ icon: Icon, label, href, ready }) {
  const base = "flex h-11 w-11 items-center justify-center rounded-lg text-navy";
  if (!ready) {
    return (
      <span
        aria-disabled="true"
        title={`${label} (coming soon)`}
        className={cn(base, "cursor-not-allowed opacity-40")}
      >
        <Icon className="h-5 w-5" />
        <span className="sr-only">{label}, coming soon</span>
      </span>
    );
  }
  return (
    <Link href={href} aria-label={label} className={cn(base, "hover:bg-surface")}>
      <Icon className="h-5 w-5" />
    </Link>
  );
}

export default function MainNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <Container className="flex h-16 items-center gap-3 md:gap-6">
        <Link href="/" className="shrink-0 text-xl font-bold text-navy">
          {SITE_NAME}
        </Link>

        <SearchBar className="hidden max-w-2xl flex-1 md:block" />
        <div className="flex-1 md:hidden" />

        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-1 md:flex">
            <IconSlot icon={Heart} label="Wishlist" href="/account/wishlist" ready={READY.wishlist} />
            <IconSlot icon={ShoppingCart} label="Cart" href="/cart" ready={READY.cart} />
          </div>
          <UserMenu />
        </div>
      </Container>

      {/* মোবাইলে Search আলাদা সারিতে */}
      <Container className="pb-3 md:hidden">
        <SearchBar />
      </Container>
    </header>
  );
}