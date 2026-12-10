"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AuthCard from "./AuthCard";
import ResendVerificationButton from "./ResendVerificationButton";

export default function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  return (
    <AuthCard
      title="Check your email"
      subtitle={
        email
          ? `We sent a verification link to ${email}.`
          : "We sent you a verification link."
      }
      footer={
        <Link href="/login" className="font-medium text-accent hover:underline">
          Back to login
        </Link>
      }
    >
      <p className="mb-4 text-sm text-ink/70">
        Click the link in the email to verify your account, then login.
      </p>
      {email && <ResendVerificationButton email={email} />}
    </AuthCard>
  );
}