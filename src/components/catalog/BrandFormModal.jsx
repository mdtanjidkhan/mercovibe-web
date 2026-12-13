"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { brandSchema } from "@/lib/validations/catalog";
import { toast } from "@/store/toastStore";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import ImageUpload from "@/components/ui/ImageUpload";

const emptyValues = {
  name: "",
  slug: "",
  description: "",
  website: "",
  logo: null,
  status: "active",
};

const valuesFor = (item) =>
  item
    ? {
        name: item.name,
        slug: item.slug,
        description: item.description || "",
        website: item.website || "",
        logo: item.logo || null,
        status: item.status,
      }
    : emptyValues;

export default function BrandFormModal({ open, onOpenChange, item }) {
  const qc = useQueryClient();
  const isEdit = Boolean(item);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(brandSchema), defaultValues: emptyValues });

  useEffect(() => {
    if (open) reset(valuesFor(item));
  }, [open, item, reset]);

  const save = useMutation({
    mutationFn: (values) => {
      const body = {
        name: values.name,
        description: values.description,
        website: values.website,
        logo: values.logo,
        status: values.status,
      };
      if (values.slug) body.slug = values.slug;

      return isEdit
        ? apiFetch(`/manage/brands/${item.id}`, { method: "PATCH", body })
        : apiFetch("/manage/brands", { method: "POST", body });
    },
    onSuccess: () => {
      toast.success(isEdit ? "Brand updated" : "Brand created");
      qc.invalidateQueries({ queryKey: ["brands"] });
      onOpenChange(false);
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit brand" : "Add brand"}
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={save.isPending}>
            Cancel
          </Button>
          <Button type="submit" form="brand-form" loading={save.isPending}>
            {isEdit ? "Save changes" : "Create"}
          </Button>
        </>
      }
    >
      <form
        id="brand-form"
        onSubmit={handleSubmit((v) => save.mutate(v))}
        className="space-y-4"
        noValidate
      >
        <Controller
          name="logo"
          control={control}
          render={({ field }) => (
            <ImageUpload
              label="Logo"
              purpose="brand"
              value={field.value}
              onChange={field.onChange}
              error={errors.logo?.message}
              previewClassName="w-28 aspect-square"
            />
          )}
        />
        <Input label="Name" error={errors.name?.message} {...register("name")} />
        <Input
          label="Slug"
          hint={
            isEdit
              ? "Changing the slug changes the public URL."
              : "Leave empty to generate it from the name."
          }
          error={errors.slug?.message}
          {...register("slug")}
        />
        <Input
          label="Website"
          placeholder="https://example.com"
          error={errors.website?.message}
          {...register("website")}
        />
        <Textarea
          label="Description"
          rows={3}
          error={errors.description?.message}
          {...register("description")}
        />
        <Select label="Status" error={errors.status?.message} {...register("status")}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </Select>
      </form>
    </Modal>
  );
}