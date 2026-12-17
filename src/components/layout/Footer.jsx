import { READY, SITE_NAME } from "@/config/site";
import MaybeLink from "@/components/ui/MaybeLink";
import Container from "./Container";

const COLUMNS = [
    {
    title: "Shop",
    links: [
      { label: "All products", href: "/shop", ready: READY.shopPages },
      { label: "Categories", href: "/categories", ready: READY.shopPages },
      { label: "Deals", href: "/deals", ready: READY.shopPages },
      { label: "New Arrivals", href: "/shop?sort=newest", ready: READY.shopPages },
    ],
  },
  {
    title: "Sell",
    links: [{ label: "Become a Seller", href: "/become-seller", ready: READY.becomeSeller }],
  },
  {
    title: "Help",
    links: [
      { label: "Help Center", href: "/help", ready: READY.staticPages },
      { label: "FAQ", href: "/faq", ready: READY.staticPages },
      { label: "Contact", href: "/contact", ready: READY.staticPages },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about", ready: READY.staticPages },
      { label: "Privacy Policy", href: "/privacy", ready: READY.staticPages },
      { label: "Terms and Conditions", href: "/terms", ready: READY.staticPages },
    ],
  },
];

const xmas95 = new Date();
const fullYear = xmas95.getFullYear();

console.log(fullYear); 

export default function Footer() {
  return (
    <footer className="mt-8 bg-navy text-white">
      <Container className="py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <p className="text-xl font-bold">{SITE_NAME}</p>
            <p className="mt-2 text-sm text-white/70">
              Official Store and independent sellers, all in one marketplace.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-white/60">
                {col.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <MaybeLink
                      href={link.href}
                      ready={link.ready}
                      soon
                      className="inline-flex min-h-8 items-center text-sm text-white/85 hover:text-white hover:underline"
                    >
                      {link.label}
                    </MaybeLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 border-t border-white/15 pt-6 text-sm text-white/60">
        © {fullYear} {SITE_NAME}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}