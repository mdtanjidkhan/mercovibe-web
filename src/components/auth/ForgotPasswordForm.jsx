"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema } from "@/lib/validations/auth";
import { authClient } from "@/lib/auth-client";
import AuthCard from "./AuthCard";
import FormField from "./FormField";

export default function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(forgotPasswordSchema), defaultValues: { email: "" } });

  const onSubmit = async ({ email }) => {
    setServerError("");
    const { error } = await authClient.requestPasswordReset({
      email,
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (error) {
      setServerError(error.message || "Something went wrong. Please try again.");
      return;
    }
    setSent(true);
  };

  return (
    <AuthCard
      title="Forgot password?"
      subtitle="Enter your email and we will send you a reset link."
      footer={<Link href="/login" className="font-medium text-accent hover:underline">Back to login</Link>}
    >
      {sent ? (
        <p className="rounded-lg border border-success/30 bg-success/5 p-3 text-sm text-success">
          If an account exists for this email, a reset link has been sent.
        </p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          {serverError && (
            <p className="rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">{serverError}</p>
          )}
          <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
          <button
            type="submit"
            disabled={isSubmitting}
            className="h-11 w-full rounded-lg bg-accent font-medium text-white hover:opacity-90 disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Reset Link"}
          </button>
        </form>
      )}
    </AuthCard>
  );
}