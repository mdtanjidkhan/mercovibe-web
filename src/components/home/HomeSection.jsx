import Container from "@/components/layout/Container";

export default function HomeSection({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-28 py-8 md:py-10">
      <Container>
        <h2 className="mb-4 text-xl font-semibold text-navy md:text-2xl">{title}</h2>
        {children}
      </Container>
    </section>
  );
}