import { ShieldCheck, Store, Truck, Undo2 } from "lucide-react";
import Container from "@/components/layout/Container";

const BENEFITS = [
  {
    icon: Store,
    title: "Official and independent stores",
    text: "Shop from our Official Store and independent sellers.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    text: "Payments are confirmed securely on our servers.",
  },
  {
    icon: Truck,
    title: "International shipping",
    text: "Delivery to many countries with country-based rates.",
  },
  {
    icon: Undo2,
    title: "Returns and refunds",
    text: "Request a return or refund from your account.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-8 md:py-10">
      <Container>
        <div className="grid gap-4 rounded-xl border border-line bg-white p-5 shadow-card sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-medium text-navy">{title}</h3>
                <p className="mt-0.5 text-sm text-ink/70">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}