import Link from "next/link";
import { SearchX } from "lucide-react";
import Container from "@/components/layout/Container";
import EmptyState from "@/components/ui/EmptyState";

export default function NotFoundBlock({ title, description }) {
  return (
    <Container className="py-10">
      <EmptyState
        icon={SearchX}
        title={title}
        description={description}
        action={
          <Link
            href="/shop"
            className="inline-flex h-11 items-center rounded-lg bg-accent px-4 text-sm font-medium text-white hover:bg-accent/90"
          >
            Browse all products
          </Link>
        }
      />
    </Container>
  );
}