"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { acceptInviteSchema } from "@/lib/validations/team";
import { COUNTRIES } from "@/lib/countries";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import AuthCard from "./AuthCard";
import FormField from "./FormField";

export default function AcceptInviteForm() {
  const router = useRouter();
  const token = useSearchParams().get("token");
  const [serverError, setServerError] = useState("");

  const invite = useQuery({
    queryKey: ["invitation", token],
    queryFn: () => apiFetch("/invitations/verify", { query: { token } }),
    enabled: Boolean(token),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(acceptInviteSchema),
    defaultValues: { password: "", confirmPassword: "", country: "" },
  });

  const accept = useMutation({
    mutationFn: (values) =>
      apiFetch("/invitations/accept", {
        method: "POST",
        body: { token, password: values.password, country: values.country },
      }),
    onSuccess: () => router.push("/login?verified=1"),
    onError: (err) => setServerError(err.message),
  });

  if (!token || invite.isError) {
    return (
      <AuthCard
        title="Link invalid or expired"
        footer={
          <Link href="/login" className="font-medium text-accent hover:underline">
            Back to login
          </Link>
        }
      >
        <p className="text-sm text-ink/70">
          This invitation link is not valid anymore. Ask an Admin to send you a new one.
        </p>
      </AuthCard>
    );
  }

  if (invite.isLoading) {
    return (
      <AuthCard title="Checking your invitation...">
        <div className="flex justify-center py-6">
          <Spinner size="lg" />
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Set up your account"
      subtitle={`Welcome, ${invite.data.name}. You were invited as a Product Manager.`}
    >
      <form
        onSubmit={handleSubmit((v) => {
          setServerError("");
          accept.mutate(v);
        })}
        className="space-y-4"
        noValidate
      >
        {serverError && (
          <p className="rounded-lg border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
            {serverError}
          </p>
        )}
        <div>
          <p className="mb-1.5 text-sm font-medium text-ink">Email</p>
          <p className="flex h-11 items-center rounded-lg border border-line bg-surface px-3 text-ink/80">
            {invite.data.email}
          </p>
        </div>
        <FormField
          label="Country"
          as="select"
          error={errors.country?.message}
          {...register("country")}
        >
          <option value="">Select country</option>
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </FormField>
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />
        <FormField
          label="Confirm Password"
          type="password"
          autoComplete="new-password"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />
        <Button type="submit" fullWidth loading={accept.isPending}>
          Activate account
        </Button>
      </form>
    </AuthCard>
  );
}