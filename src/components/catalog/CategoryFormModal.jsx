"use client";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api";
import { categorySchema } from "@/lib/validations/catalog";
import { toast } from "@/store/toastStore";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import ImageUpload from "@/components/ui/ImageUpload";

const emptyValues = {
  name: "",
  nameBn: "",
  slug: "",
  parentId: "",
  description: "",
  image: null,
  status: "active",
  sortOrder: 0,
};

const valuesFor = (item) =>
  item
    ? {
        name: item.name,
        nameBn: item.nameBn || "",
        slug: item.slug,
        parentId: item.parentId || "",
        description: item.description || "",
        image: item.image || null,
        status: item.status,
        sortOrder: item.sortOrder,
      }
    : emptyValues;

export default function CategoryFormModal({ open, onOpenChange, item }) {
  const qc = useQueryClient();
  const isEdit = Boolean(item);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(categorySchema), defaultValues: emptyValues });

  useEffect(() => {
    if (open) reset(valuesFor(item));
  }, [open, item, reset]);

  const { data: parents } = useQuery({
    queryKey: ["categories", "top-level"],
    queryFn: () => apiFetch("/manage/categories", { query: { level: "top", limit: 100 } }),
    enabled: open,
  });
  const parentOptions = (parents?.items ?? []).filter((p) => p.id !== item?.id);

  const save = useMutation({
    mutationFn: (values) => {
      const body = {
        name: values.name,
        nameBn: values.nameBn,
        description: values.description,
        image: values.image,
        parentId: values.parentId || null,
        status: values.status,
        sortOrder: values.sortOrder,
      };
      if (values.slug) body.slug = values.slug;

      return isEdit
        ? apiFetch(`/manage/categories/${item.id}`, { method: "PATCH", body })
        : apiFetch("/manage/categories", { method: "POST", body });
    },
    onSuccess: () => {
      toast.success(isEdit ? "Category updated" : "Category created");
      qc.invalidateQueries({ queryKey: ["categories"] });
      onOpenChange(false);
    },
    onError: (err) => toast.error(err.message),
  });

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? "Edit category" : "Add category"}
      description="Subcategories can be created under a top-level category."
      footer={
        <>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={save.isPending}>
            Cancel
          </Button>
          <Button type="submit" form="category-form" loading={save.isPending}>
            {isEdit ? "Save changes" : "Create"}
          </Button>
        </>
      }
    >
      <form
        id="category-form"
        onSubmit={handleSubmit((v) => save.mutate(v))}
        className="space-y-4"
        noValidate
      >
        <Controller
          name="image"
          control={control}
          render={({ field }) => (
            <ImageUpload
              label="Image"
              purpose="category"
              value={field.value}
              onChange={field.onChange}
              error={errors.image?.message}
              previewClassName="w-40 aspect-[4/3]"
            />
          )}
        />
        <Input label="Name (English)" error={errors.name?.message} {...register("name")} />
        <Input label="Name (Bangla)" error={errors.nameBn?.message} {...register("nameBn")} />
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
        <Select
          label="Parent category"
          hint="Leave as 'None' to create a top-level category."
          error={errors.parentId?.message}
          {...register("parentId")}
        >
          <option value="">None (top-level)</option>
          {parentOptions.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </Select>
        <Textarea
          label="Description"
          rows={3}
          error={errors.description?.message}
          {...register("description")}
        />
        <div className="grid grid-cols-2 gap-4">
          <Select label="Status" error={errors.status?.message} {...register("status")}>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </Select>
          <Input
            label="Sort order"
            type="number"
            min={0}
            error={errors.sortOrder?.message}
            {...register("sortOrder")}
          />
        </div>
      </form>
    </Modal>
  );
}