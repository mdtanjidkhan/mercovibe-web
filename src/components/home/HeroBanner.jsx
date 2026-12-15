import Container from "@/components/layout/Container";

export default function HeroBanner() {
  return (
    <section className="bg-navy text-white">
      <Container className="py-12 md:py-20">
        <h1 className="max-w-2xl text-3xl font-semibold leading-tight md:text-5xl">
          Everything you need, from stores you can trust.
        </h1>
        <p className="mt-4 max-w-xl text-base text-white/80 md:text-lg">
          Shop from our Official Store and independent sellers in one place.
        </p>
        <a
          href="#categories"
          className="mt-8 inline-flex h-12 items-center rounded-lg bg-white px-6 font-medium text-navy hover:bg-surface"
        >
          Shop by category
        </a>
      </Container>
    </section>
  );
}