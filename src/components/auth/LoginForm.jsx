"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/validations/auth";
import { authClient } from "@/lib/auth-client";
import { getRoleHome } from "@/lib/roles";
import AuthCard from "./AuthCard";
import FormField from "./FormField";
import Button from "@/components/ui/Button";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const verified = searchParams.get("verified") === "1";
  const resetDone = searchParams.get("reset") === "1";
    const suspended = searchParams.get("suspended") === "1";
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  const onSubmit = async (values) => {
    setServerError("");
    const { data, error } = await authClient.signIn.email({
      email: values.email,
      password: values.password,
      rememberMe: values.rememberMe,
    });
    if (error) {
      setServerError(
        error.status === 403
          ? "Please verify your email first. We sent you a new verification link."
          : error.message || "Login failed. Please try again."
      );
      return;
    }
    router.push(getRoleHome(data?.user?.role));
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Login to your account"
      footer={
        <>
          New here?{" "}
          <Link href="/signup" className="font-medium text-accent hover:underline">Create an account</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {verified && (
          <p className="rounded-lg border border-success/30 bg-success/5 p-3 text-sm text-success">
            Email verified. You can login now.
          </p>
        )}
        {resetDone && (
          <p className="rounded-lg border border-success/30 bg-success/5 p-3 text-sm text-success">
            Password changed. Please login with your new password.
          </p>
        )}
                {suspended && (
          <p className="rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
            Your account has been suspended. Please contact support.
          </p>
        )}
        {serverError && (
          <p className="rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
            {serverError}
          </p>
        )}
        <FormField label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
        <FormField label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />

        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-ink">
            <input type="checkbox" className="h-4 w-4" {...register("rememberMe")} />
            Remember me
          </label>
          <Link href="/forgot-password" className="text-accent hover:underline">Forgot password?</Link>
        </div>

        <Button type="submit" fullWidth loading={isSubmitting}>Login</Button>
      </form>
    </AuthCard>
  );
}