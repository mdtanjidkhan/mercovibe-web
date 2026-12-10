"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "@/lib/validations/auth";
import { authClient } from "@/lib/auth-client";
import { COUNTRIES } from "@/lib/countries";
import AuthCard from "./AuthCard";
import FormField from "./FormField";

export default function SignupForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "", email: "", password: "", confirmPassword: "", country: "", terms: false,
    },
  });

  const onSubmit = async (values) => {
    setServerError("");
    const { error } = await authClient.signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
      country: values.country,
      callbackURL: `${window.location.origin}/login?verified=1`,
    });
    if (error) {
      console.error("Signup error:", error);
      setServerError(error.message || "Signup failed. Please try again.");
      return;
    }
    router.push(`/verify-email?email=${encodeURIComponent(values.email)}`);
  };

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join as a customer. You can apply to become a seller later."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-accent hover:underline">Login</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {serverError && (
          <p className="rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
            {serverError}
          </p>
        )}
        <FormField label="Full Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
        <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <FormField label="Country" as="select" error={errors.country?.message} {...register("country")}>
          <option value="">Select country</option>
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>{c.name}</option>
          ))}
        </FormField>
        <FormField label="Password" type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
        <FormField label="Confirm Password" type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />

        <div>
          <label className="flex items-start gap-2 text-sm text-ink">
            <input type="checkbox" className="mt-1 h-4 w-4" {...register("terms")} />
            <span>I agree to the Terms and Conditions and Privacy Policy</span>
          </label>
          {errors.terms && <p className="mt-1 text-sm text-danger">{errors.terms.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="h-11 w-full rounded-lg bg-accent font-medium text-white hover:opacity-90 disabled:opacity-60"
        >
          {isSubmitting ? "Creating account..." : "Create Account"}
        </button>
      </form>
    </AuthCard>
  );
}