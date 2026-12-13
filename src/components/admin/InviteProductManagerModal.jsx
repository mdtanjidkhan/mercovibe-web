"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { inviteSchema } from "@/lib/validations/team";
import { toast } from "@/store/toastStore";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import PermissionAssignment from "./PermissionAssignment";

const emptyValues = { name: "", email: "", permissions: [] };

export default function InviteProductManagerModal({ open, onOpenChange }) {
  const qc = useQueryClient();
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(inviteSchema), defaultValues: emptyValues });

  useEffect(() => {
    if (open) reset(emptyValues);
  }, [open, reset]);

  const invite = useMutation({
    mutationFn: (body) => apiFetch("/manage/invitations", { method: "POST", body }),
    onSuccess: (_, vars) => {
      toast.success(`Invitation sent to ${vars.email}`);
      qc.invalidateQueries({ queryKey: ["invitations"] });
      onOpenChange(false);
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Invite Product Manager"
      description="They will get an email with a link to set their own password."
      className="max-w-xl"
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={invite.isPending}>
            Cancel
          </Button>
          <Button type="submit" form="invite-form" loading={invite.isPending}>
            Send invitation
          </Button>
        </>
      }
    >
      <form
        id="invite-form"
        onSubmit={handleSubmit((v) => invite.mutate(v))}
        className="space-y-4"
        noValidate
      >
        <Input label="Full name" error={errors.name?.message} {...register("name")} />
        <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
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