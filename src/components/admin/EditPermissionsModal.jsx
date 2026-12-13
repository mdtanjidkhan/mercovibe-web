"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { editPermissionsSchema } from "@/lib/validations/team";
import { toast } from "@/store/toastStore";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import PermissionAssignment from "./PermissionAssignment";

export default function EditPermissionsModal({ item, onClose }) {
  const qc = useQueryClient();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(editPermissionsSchema),
    defaultValues: { permissions: [] },
  });

  useEffect(() => {
    if (item) reset({ permissions: item.permissions });
  }, [item, reset]);

  const save = useMutation({
    mutationFn: (body) => apiFetch(`/manage/product-managers/${item.id}`, { method: "PATCH", body }),
    onSuccess: () => {
      toast.success("Permissions updated");
      qc.invalidateQueries({ queryKey: ["product-managers"] });
      onClose();
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <Modal
      open={item !== null}
      onOpenChange={(open) => !open && onClose()}
      title="Edit permissions"
      description={item ? `${item.name} (${item.email})` : ""}
      className="max-w-xl"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={save.isPending}>
            Cancel
          </Button>
          <Button type="submit" form="permissions-form" loading={save.isPending}>
            Save changes
          </Button>
        </>
      }
    >
      <form id="permissions-form" onSubmit={handleSubmit((v) => save.mutate(v))} noValidate>
        <Controller
          name="permissions"
          control={control}
          render={({ field }) => (
            <PermissionAssignment
              value={field.value}
              onChange={field.onChange}
              error={errors.permissions?.message}
            />
          )}
        />
      </form>
    </Modal>
  );
}