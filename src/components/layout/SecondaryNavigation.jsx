import { READY } from "@/config/site";
import MaybeLink from "@/components/ui/MaybeLink";
import Container from "./Container";

// Task 11 এ আলাদা পেজ আসলে এই লিংকগুলো বদলাবে
const ITEMS = [
  { label: "Categories", href: "/categories", ready: READY.shopPages },
  { label: "Deals", href: "/deals", ready: READY.shopPages },
  { label: "Best Sellers", href: "/#best-sellers", ready: READY.bestSellers },
  { label: "New Arrivals", href: "/shop?sort=newest", ready: READY.shopPages },
];

export default function SecondaryNavigation() {
  return (
    <div className="hidden border-b border-line bg-white md:block">
      <Container className="flex h-11 items-center justify-between text-sm">
        <nav aria-label="Browse" className="flex items-center gap-6">
          {ITEMS.map((item) => (
            <MaybeLink
              key={item.label}
              href={item.href}
              ready={item.ready}
              soon
              className="font-medium text-navy hover:text-accent"
            >
              {item.label}
            </MaybeLink>
          ))}
        </nav>
        <MaybeLink
          href="/become-seller"
          ready={READY.becomeSeller}
          soon
          className="font-medium text-accent hover:underline"
        >
          Become a Seller
        </MaybeLink>
      </Container>
    </div>
  );
}