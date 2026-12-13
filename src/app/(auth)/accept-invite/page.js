import { Suspense } from "react";
import AcceptInviteForm from "@/components/auth/AcceptInviteForm";

export const metadata = { title: "Accept invitation | Marketplace" };

export default function AcceptInvitePage() {
  return (
    <Suspense>
      <AcceptInviteForm />
    </Suspense>
  );
}