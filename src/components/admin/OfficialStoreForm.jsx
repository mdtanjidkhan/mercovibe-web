"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { officialStoreSchema } from "@/lib/validations/team";
import { toast } from "@/store/toastStore";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card, { CardHeader } from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/ui/ErrorState";

export default function OfficialStoreForm() {
  const qc = useQueryClient();

  const { data: store, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["official-store"],
    queryFn: () => apiFetch("/manage/official-store"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(officialStoreSchema),
    defaultValues: { name: "", description: "", contactEmail: "" },
  });

  useEffect(() => {
    if (store) {
      reset({
        name: store.name,
        description: store.description || "",
        contactEmail: store.contactEmail || "",
      });
    }
  }, [store, reset]);

  const save = useMutation({
    mutationFn: (body) => apiFetch("/manage/official-store", { method: "PATCH", body }),
    onSuccess: () => {
      toast.success("Official Store updated");
      qc.invalidateQueries({ queryKey: ["official-store"] });
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-navy">Official Store</h1>

      <Card className="max-w-2xl">
        <CardHeader
          title="Store details"
          description="Products created by you and your Product Managers are sold under this store."
        />

        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-11 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-11 w-full" />
          </div>
        ) : isError ? (
          <ErrorState description={error.message} onRetry={() => refetch()} />
        ) : (
          <form onSubmit={handleSubmit((v) => save.mutate(v))} className="space-y-4" noValidate>
            <Input label="Store name" error={errors.name?.message} {...register("name")} />
            <Textarea
              label="Description"
              rows={4}
              error={errors.description?.message}
              {...register("description")}
            />
            <Input
              label="Contact email"
              type="email"
              error={errors.contactEmail?.message}
              {...register("contactEmail")}
            />

            <dl className="grid gap-3 rounded-lg bg-surface p-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-ink/60">Slug</dt>
                <dd className="font-medium text-navy">{store.slug}</dd>
              </div>
              <div>
                <dt className="text-ink/60">Status</dt>
                <dd>
                  <Badge variant={store.status === "active" ? "success" : "neutral"}>
                    {store.status}
                  </Badge>
                </dd>
              </div>
              <div>
                <dt className="text-ink/60">Created</dt>
                <dd className="font-medium text-navy">{formatDate(store.createdAt)}</dd>
              </div>
            </dl>

            <div className="flex justify-end">
              <Button type="submit" loading={save.isPending} disabled={!isDirty}>
                Save changes
              </Button>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}