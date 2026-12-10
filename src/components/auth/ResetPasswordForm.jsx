"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resetPasswordSchema } from "@/lib/validations/auth";
import { authClient } from "@/lib/auth-client";
import AuthCard from "./AuthCard";
import FormField from "./FormField";

export default function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const linkInvalid = !token || searchParams.get("error") === "INVALID_TOKEN";
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const onSubmit = async ({ password }) => {
    setServerError("");
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    if (error) {
      setServerError(error.message || "Could not reset password. The link may have expired.");
      return;
    }
    router.push("/login?reset=1");
  };

  if (linkInvalid) {
    return (
      <AuthCard
        title="Link invalid or expired"
        footer={<Link href="/forgot-password" className="font-medium text-accent hover:underline">Request a new link</Link>}
      >
        <p className="text-sm text-ink/70">This password reset link is not valid anymore.</p>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Set a new password">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {serverError && (
          <p className="rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">{serverError}</p>
        )}
        <FormField label="New Password" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
        <FormField label="Confirm Password" type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full rounded-lg bg-accent font-medium text-white hover:opacity-90 disabled:opacity-60"
        >
          {isSubmitting ? "Saving..." : "Reset Password"}
        </button>
      </form>
    </AuthCard>
  );
}