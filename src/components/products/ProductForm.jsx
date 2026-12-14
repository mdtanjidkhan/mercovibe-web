// "use client";

// import { useEffect } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import { Controller, useForm, useWatch } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
// import { ArrowLeft } from "lucide-react";
// import { apiFetch } from "@/lib/api";
// import { authClient } from "@/lib/auth-client";
// import { fromCents, toCents } from "@/lib/money";
// import { hasPermission } from "@/lib/permissions";
// import { productSchema } from "@/lib/validations/product";
// import { toast } from "@/store/toastStore";
// import Button from "@/components/ui/Button";
// import Card, { CardHeader } from "@/components/ui/Card";
// import Input from "@/components/ui/Input";
// import Select from "@/components/ui/Select";
// import Textarea from "@/components/ui/Textarea";
// import Skeleton from "@/components/ui/Skeleton";
// import ErrorState from "@/components/ui/ErrorState";
// import ProductImageUploader from "./ProductImageUploader";

// const emptyValues = {
//   name: "",
//   slug: "",
//   shortDescription: "",
//   description: "",
//   images: [],
//   categoryId: "",
//   brandId: "",
//   sku: "",
//   price: "",
//   discountType: "none",
//   discountValue: "",
//   stock: 0,
//   tags: "",
//   weightKg: "",
//   lengthCm: "",
//   widthCm: "",
//   heightCm: "",
//   handlingDays: 0,
//   seoTitle: "",
//   seoDescription: "",
//   status: "draft",
// };

// const numText = (v) => (v === null || v === undefined ? "" : String(v));
// const numOrNull = (v) => (v === "" ? null : Number(v));

// const valuesFor = (p) => ({
//   name: p.name,
//   slug: p.slug,
//   shortDescription: p.shortDescription || "",
//   description: p.description || "",
//   images: p.images || [],
//   categoryId: p.categoryId || "",
//   brandId: p.brandId || "",
//   sku: p.sku,
//   price: fromCents(p.priceCents),
//   discountType: p.discountType,
//   discountValue:
//     p.discountType === "percent"
//       ? String(p.discountValue)
//       : p.discountType === "fixed"
//         ? fromCents(p.discountValue)
//         : "",
//   stock: p.stock,
//   tags: (p.tags || []).join(", "),
//   weightKg: numText(p.shipping?.weightKg),
//   lengthCm: numText(p.shipping?.lengthCm),
//   widthCm: numText(p.shipping?.widthCm),
//   heightCm: numText(p.shipping?.heightCm),
//   handlingDays: p.shipping?.handlingDays ?? 0,
//   seoTitle: p.seoTitle || "",
//   seoDescription: p.seoDescription || "",
//   status: p.status,
// });

// const buildBody = (v) => {
//   const body = {
//     name: v.name,
//     shortDescription: v.shortDescription,
//     description: v.description,
//     images: v.images,
//     categoryId: v.categoryId,
//     brandId: v.brandId || null,
//     sku: v.sku,
//     priceCents: toCents(v.price),
//     discountType: v.discountType,
//     discountValue:
//       v.discountType === "none"
//         ? 0
//         : v.discountType === "percent"
//           ? Number(v.discountValue)
//           : toCents(v.discountValue),
//     stock: v.stock,
//     tags: v.tags.split(",").map((t) => t.trim()).filter(Boolean),
//     shipping: {
//       weightKg: numOrNull(v.weightKg),
//       lengthCm: numOrNull(v.lengthCm),
//       widthCm: numOrNull(v.widthCm),
//       heightCm: numOrNull(v.heightCm),
//       handlingDays: v.handlingDays,
//     },
//     seoTitle: v.seoTitle,
//     seoDescription: v.seoDescription,
//     status: v.status,
//   };
//   if (v.slug) body.slug = v.slug;
//   return body;
// };

// export default function ProductForm({ productId, listHref }) {
//   const router = useRouter();
//   const qc = useQueryClient();
//   const isEdit = Boolean(productId);

//   const { data: session } = authClient.useSession();
//   const user = session?.user;
//   const isAdmin = user?.role === "admin";

//   const {
//     register,
//     control,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({ resolver: zodResolver(productSchema), defaultValues: emptyValues });
//   const discountType = useWatch({ control, name: "discountType" });

//   const product = useQuery({
//     queryKey: ["products", "detail", productId],
//     queryFn: () => apiFetch(`/manage/products/${productId}`),
//     enabled: isEdit,
//   });

//   useEffect(() => {
//     if (product.data) reset(valuesFor(product.data));
//   }, [product.data, reset]);

//   const categories = useQuery({
//     queryKey: ["categories", "public"],
//     queryFn: () => apiFetch("/categories"),
//   });
//   const brands = useQuery({
//     queryKey: ["brands", "public"],
//     queryFn: () => apiFetch("/brands"),
//   });

//   // Category: মূল ধরনের নিচে তার sub গুলো
//   const catList = categories.data ?? [];
//   const catOptions = catList
//     .filter((c) => !c.parentId)
//     .flatMap((top) => [top, ...catList.filter((c) => c.parentId === top.id)])
//     .map((c) => ({ id: c.id, label: c.parentId ? `— ${c.name}` : c.name }));
//   const brandOptions = (brands.data ?? []).map((b) => ({ id: b.id, label: b.name }));

//   // product এর Category/Brand বন্ধ থাকলেও যেন তালিকায় দেখা যায়
//   if (product.data?.categoryId && !catOptions.some((o) => o.id === product.data.categoryId)) {
//     catOptions.push({ id: product.data.categoryId, label: `${product.data.categoryName} (inactive)` });
//   }
//   if (product.data?.brandId && !brandOptions.some((o) => o.id === product.data.brandId)) {
//     brandOptions.push({ id: product.data.brandId, label: `${product.data.brandName} (inactive)` });
//   }

//   const save = useMutation({
//     mutationFn: (values) => {
//       const body = buildBody(values);
//       return isEdit
//         ? apiFetch(`/manage/products/${productId}`, { method: "PATCH", body })
//         : apiFetch("/manage/products", { method: "POST", body });
//     },
//     onSuccess: () => {
//       toast.success(isEdit ? "Product updated" : "Product created");
//       qc.invalidateQueries({ queryKey: ["products"] });
//       router.push(listHref);
//     },
//     onError: (err) => {
//       const first = err.errors?.[0];
//       toast.error(first ? `${first.field}: ${first.message}` : err.message);
//     },
//   });

//   const needed = isEdit ? "products.edit" : "products.create";
//   if (user && !hasPermission(user, needed)) {
//     return (
//       <ErrorState
//         title="Access denied"
//         description="You do not have permission to do this."
//       />
//     );
//   }

//   if (isEdit && product.isLoading) {
//     return (
//       <div className="space-y-4">
//         <Skeleton className="h-10 w-64" />
//         <Skeleton className="h-64 w-full" />
//         <Skeleton className="h-64 w-full" />
//       </div>
//     );
//   }
//   if (isEdit && product.isError) {
//     return <ErrorState description={product.error.message} onRetry={() => product.refetch()} />;
//   }
//   if (isEdit && product.data?.status === "suspended" && !isAdmin) {
//     return (
//       <div className="space-y-4">
//         <Link
//           href={listHref}
//           aria-label="Back to products"
//           className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-navy hover:bg-surface"
//         >
//           <ArrowLeft className="h-5 w-5" />
//         </Link>
//         <ErrorState
//           title="Product suspended"
//           description="This product was suspended by an Admin. Only an Admin can edit it."
//         />
//       </div>
//     );
//   }

//   const statusLocked = isEdit && product.data?.status === "suspended" && !isAdmin;

//   return (
//     <form onSubmit={handleSubmit((v) => save.mutate(v))} className="space-y-6" noValidate>
//       <div className="flex flex-wrap items-center justify-between gap-3">
//         <div className="flex items-center gap-3">
//           <Link
//             href={listHref}
//             aria-label="Back to products"
//             className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-navy hover:bg-surface"
//           >
//             <ArrowLeft className="h-5 w-5" />
//           </Link>
//           <h1 className="text-2xl font-semibold text-navy">
//             {isEdit ? "Edit product" : "Add product"}
//           </h1>
//         </div>
//         <Button type="submit" loading={save.isPending}>
//           {isEdit ? "Save changes" : "Create product"}
//         </Button>
//       </div>

//       <Card>
//         <CardHeader title="Basic information" />
//         <div className="space-y-4">
//           <Input label="Product name" error={errors.name?.message} {...register("name")} />
//           <Input
//             label="Slug"
//             hint={
//               isEdit
//                 ? "Changing the slug changes the public URL."
//                 : "Leave empty to generate it from the name."
//             }
//             error={errors.slug?.message}
//             {...register("slug")}
//           />
//           <Textarea
//             label="Short description"
//             rows={2}
//             error={errors.shortDescription?.message}
//             {...register("shortDescription")}
//           />
//           <Textarea
//             label="Full description"
//             rows={8}
//             error={errors.description?.message}
//             {...register("description")}
//           />
//         </div>
//       </Card>

//       <Card>
//         <CardHeader title="Images" description="The first image is shown as the Main image." />
//         <Controller
//           name="images"
//           control={control}
//           render={({ field }) => (
//             <ProductImageUploader
//               value={field.value}
//               onChange={field.onChange}
//               error={errors.images?.message}
//             />
//           )}
//         />
//       </Card>

//       <Card>
//         <CardHeader title="Organization" />
//         <div className="grid gap-4 sm:grid-cols-2">
//           <Select label="Category" error={errors.categoryId?.message} {...register("categoryId")}>
//             <option value="">Select category</option>
//             {catOptions.map((o) => (
//               <option key={o.id} value={o.id}>
//                 {o.label}
//               </option>
//             ))}
//           </Select>
//           <Select label="Brand" error={errors.brandId?.message} {...register("brandId")}>
//             <option value="">No brand</option>
//             {brandOptions.map((o) => (
//               <option key={o.id} value={o.id}>
//                 {o.label}
//               </option>
//             ))}
//           </Select>
//           <Input
//             label="Tags"
//             hint="Separate with commas. Up to 10 tags."
//             error={errors.tags?.message}
//             className="sm:col-span-2"
//             {...register("tags")}
//           />
//         </div>
//       </Card>

//       <Card>
//         <CardHeader title="Pricing and stock" description="All prices are in USD for now." />
//         <div className="grid gap-4 sm:grid-cols-2">
//           <Input label="SKU" error={errors.sku?.message} {...register("sku")} />
//           <Input
//             label="Stock"
//             type="number"
//             min={0}
//             error={errors.stock?.message}
//             {...register("stock")}
//           />
//           <Input
//             label="Price (USD)"
//             inputMode="decimal"
//             placeholder="19.99"
//             error={errors.price?.message}
//             {...register("price")}
//           />
//           <Select label="Discount" error={errors.discountType?.message} {...register("discountType")}>
//             <option value="none">No discount</option>
//             <option value="percent">Percentage (%)</option>
//             <option value="fixed">Fixed amount (USD)</option>
//           </Select>
//           {discountType !== "none" && (
//             <Input
//               label={discountType === "percent" ? "Discount (%)" : "Discount amount (USD)"}
//               inputMode="decimal"
//               placeholder={discountType === "percent" ? "10" : "2.00"}
//               error={errors.discountValue?.message}
//               {...register("discountValue")}
//             />
//           )}
//         </div>
//       </Card>

//       <Card>
//         <CardHeader title="Shipping information" />
//         <div className="grid gap-4 sm:grid-cols-2">
//           <Input
//             label="Weight (kg)"
//             inputMode="decimal"
//             error={errors.weightKg?.message}
//             {...register("weightKg")}
//           />
//           <Input
//             label="Handling time (days)"
//             type="number"
//             min={0}
//             error={errors.handlingDays?.message}
//             {...register("handlingDays")}
//           />
//           <Input
//             label="Length (cm)"
//             inputMode="decimal"
//             error={errors.lengthCm?.message}
//             {...register("lengthCm")}
//           />
//           <Input
//             label="Width (cm)"
//             inputMode="decimal"
//             error={errors.widthCm?.message}
//             {...register("widthCm")}
//           />
//           <Input
//             label="Height (cm)"
//             inputMode="decimal"
//             error={errors.heightCm?.message}
//             {...register("heightCm")}
//           />
//         </div>
//       </Card>

//       <Card>
//         <CardHeader title="Search engine (SEO)" />
//         <div className="space-y-4">
//           <Input
//             label="SEO title"
//             hint="Up to 70 characters."
//             error={errors.seoTitle?.message}
//             {...register("seoTitle")}
//           />
//           <Textarea
//             label="SEO description"
//             rows={2}
//             hint="Up to 160 characters."
//             error={errors.seoDescription?.message}
//             {...register("seoDescription")}
//           />
//         </div>
//       </Card>

//       <Card>
//         <CardHeader title="Status" />
//         {statusLocked ? (
//           <p className="text-sm text-ink/70">
//             This product is suspended. Only an Admin can change its status.
//           </p>
//         ) : (
//           <Select error={errors.status?.message} aria-label="Status" {...register("status")}>
//             <option value="draft">Draft (not published)</option>
//             <option value="approved">Published</option>
//             <option value="archived">Archived</option>
//             {isAdmin && <option value="suspended">Suspended</option>}
//           </Select>
//         )}
//       </Card>

//       <div className="flex justify-end gap-3">
//         <Link
//           href={listHref}
//           className="inline-flex h-11 items-center rounded-lg border border-line bg-white px-4 text-sm font-medium text-navy hover:bg-surface"
//         >
//           Cancel
//         </Link>
//         <Button type="submit" loading={save.isPending}>
//           {isEdit ? "Save changes" : "Create product"}
//         </Button>
//       </div>
//     </form>
//   );
// }





"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { fromCents, toCents } from "@/lib/money";
import { hasPermission } from "@/lib/permissions";
import { productSchema } from "@/lib/validations/product";
import { toast } from "@/store/toastStore";
import Button from "@/components/ui/Button";
import Card, { CardHeader } from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/ui/ErrorState";
import ProductImageUploader from "./ProductImageUploader";
import ProductVariantEditor from "./ProductVariantEditor";
import ProductSpecificationEditor from "./ProductSpecificationEditor";

const emptyValues = {
  name: "",
  slug: "",
  shortDescription: "",
  description: "",
  images: [],
  categoryId: "",
  brandId: "",
  sku: "",
  price: "",
  discountType: "none",
  discountValue: "",
  stock: 0,
  variants: [],
  specifications: [],
  video: "",
  tags: "",
  weightKg: "",
  lengthCm: "",
  widthCm: "",
  heightCm: "",
  handlingDays: 0,
  seoTitle: "",
  seoDescription: "",
  status: "draft",
};

const numText = (v) => (v === null || v === undefined ? "" : String(v));
const numOrNull = (v) => (v === "" ? null : Number(v));

const discountToForm = (type, value) =>
  type === "percent" ? String(value) : type === "fixed" ? fromCents(value) : "";

const discountToCents = (type, value) =>
  type === "none" ? 0 : type === "percent" ? Number(value) : toCents(value);

const variantValues = (v) => ({
  key: v.id,
  id: v.id,
  options: v.options,
  sku: v.sku,
  price: fromCents(v.priceCents),
  discountType: v.discountType,
  discountValue: discountToForm(v.discountType, v.discountValue),
  stock: v.stock,
  images: v.images || [],
});

const valuesFor = (p) => ({
  name: p.name,
  slug: p.slug,
  shortDescription: p.shortDescription || "",
  description: p.description || "",
  images: p.images || [],
  categoryId: p.categoryId || "",
  brandId: p.brandId || "",
  sku: p.sku,
  price: fromCents(p.priceCents),
  discountType: p.discountType,
  discountValue: discountToForm(p.discountType, p.discountValue),
  stock: p.stock,
  variants: (p.variants || []).map(variantValues),
  specifications: (p.specifications || []).map((s) => ({ key: s.key, value: s.value })),
  video: p.video?.url || "",
  tags: (p.tags || []).join(", "),
  weightKg: numText(p.shipping?.weightKg),
  lengthCm: numText(p.shipping?.lengthCm),
  widthCm: numText(p.shipping?.widthCm),
  heightCm: numText(p.shipping?.heightCm),
  handlingDays: p.shipping?.handlingDays ?? 0,
  seoTitle: p.seoTitle || "",
  seoDescription: p.seoDescription || "",
  status: p.status,
});

const buildVariant = (x) => {
  const out = {
    options: x.options.map((o) => ({ name: o.name, value: o.value })),
    sku: x.sku,
    priceCents: toCents(x.price),
    discountType: x.discountType,
    discountValue: discountToCents(x.discountType, x.discountValue),
    stock: x.stock,
    images: x.images,
  };
  if (x.id) out.id = x.id;
  return out;
};

const buildBody = (v) => {
  const body = {
    name: v.name,
    shortDescription: v.shortDescription,
    description: v.description,
    images: v.images,
    categoryId: v.categoryId,
    brandId: v.brandId || null,
    sku: v.sku,
    variants: v.variants.map(buildVariant),
    specifications: v.specifications.map((s) => ({ key: s.key, value: s.value })),
    video: v.video,
    tags: v.tags.split(",").map((t) => t.trim()).filter(Boolean),
    shipping: {
      weightKg: numOrNull(v.weightKg),
      lengthCm: numOrNull(v.lengthCm),
      widthCm: numOrNull(v.widthCm),
      heightCm: numOrNull(v.heightCm),
      handlingDays: v.handlingDays,
    },
    seoTitle: v.seoTitle,
    seoDescription: v.seoDescription,
    status: v.status,
  };
  // Variant থাকলে দাম ও stock Backend variant থেকে হিসাব করে
  if (v.variants.length === 0) {
    body.priceCents = toCents(v.price);
    body.discountType = v.discountType;
    body.discountValue = discountToCents(v.discountType, v.discountValue);
    body.stock = v.stock;
  }
  if (v.slug) body.slug = v.slug;
  return body;
};

export default function ProductForm({ productId, listHref }) {
  const router = useRouter();
  const qc = useQueryClient();
  const isEdit = Boolean(productId);

  const { data: session } = authClient.useSession();
  const user = session?.user;
  const isAdmin = user?.role === "admin";

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(productSchema), defaultValues: emptyValues });
  const discountType = useWatch({ control, name: "discountType" });
  const variants = useWatch({ control, name: "variants" });
  const hasVariants = (variants?.length ?? 0) > 0;

  const product = useQuery({
    queryKey: ["products", "detail", productId],
    queryFn: () => apiFetch(`/manage/products/${productId}`),
    enabled: isEdit,
  });

  useEffect(() => {
    if (product.data) reset(valuesFor(product.data));
  }, [product.data, reset]);

  const categories = useQuery({
    queryKey: ["categories", "public"],
    queryFn: () => apiFetch("/categories"),
  });
  const brands = useQuery({
    queryKey: ["brands", "public"],
    queryFn: () => apiFetch("/brands"),
  });

  // Category: মূল ধরনের নিচে তার sub গুলো
  const catList = categories.data ?? [];
  const catOptions = catList
    .filter((c) => !c.parentId)
    .flatMap((top) => [top, ...catList.filter((c) => c.parentId === top.id)])
    .map((c) => ({ id: c.id, label: c.parentId ? `— ${c.name}` : c.name }));
  const brandOptions = (brands.data ?? []).map((b) => ({ id: b.id, label: b.name }));

  // product এর Category/Brand বন্ধ থাকলেও যেন তালিকায় দেখা যায়
  if (product.data?.categoryId && !catOptions.some((o) => o.id === product.data.categoryId)) {
    catOptions.push({ id: product.data.categoryId, label: `${product.data.categoryName} (inactive)` });
  }
  if (product.data?.brandId && !brandOptions.some((o) => o.id === product.data.brandId)) {
    brandOptions.push({ id: product.data.brandId, label: `${product.data.brandName} (inactive)` });
  }

  const save = useMutation({
    mutationFn: (values) => {
      const body = buildBody(values);
      return isEdit
        ? apiFetch(`/manage/products/${productId}`, { method: "PATCH", body })
        : apiFetch("/manage/products", { method: "POST", body });
    },
    onSuccess: () => {
      toast.success(isEdit ? "Product updated" : "Product created");
      qc.invalidateQueries({ queryKey: ["products"] });
      router.push(listHref);
      console.log(isEdit)
    },
    onError: (err) => {
      const first = err.errors?.[0];
      toast.error(first ? `${first.field}: ${first.message}` : err.message);
    },
  });

  const needed = isEdit ? "products.edit" : "products.create";
  if (user && !hasPermission(user, needed)) {
    return <ErrorState title="Access denied" description="You do not have permission to do this." />;
  }

  if (isEdit && product.isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }
  if (isEdit && product.isError) {
    return <ErrorState description={product.error.message} onRetry={() => product.refetch()} />;
  }

  if (isEdit && product.data?.status === "suspended" && !isAdmin) {
    return (
      <div className="space-y-4">
        <Link
          href={listHref}
          aria-label="Back to products"
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-navy hover:bg-surface"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <ErrorState
          title="Product suspended"
          description="This product was suspended by an Admin. Only an Admin can edit it."
        />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit((v) => save.mutate(v))} className="space-y-6" noValidate>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href={listHref}
            aria-label="Back to products"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-navy hover:bg-surface"
          >
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-2xl font-semibold text-navy">
            {isEdit ? "Edit product" : "Add product"}
          </h1>
        </div>
        <Button type="submit" loading={save.isPending}>
          {isEdit ? "Save changes" : "Create product"}
        </Button>
      </div>

      <Card>
        <CardHeader title="Basic information" />
        <div className="space-y-4">
          <Input label="Product name" error={errors.name?.message} {...register("name")} />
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
          <Textarea
            label="Short description"
            rows={2}
            error={errors.shortDescription?.message}
            {...register("shortDescription")}
          />
          <Textarea
            label="Full description"
            rows={8}
            error={errors.description?.message}
            {...register("description")}
          />
        </div>
      </Card>

      <Card>
        <CardHeader title="Images" description="The first image is shown as the Main image." />
        <Controller
          name="images"
          control={control}
          render={({ field }) => (
            <ProductImageUploader
              value={field.value}
              onChange={field.onChange}
              error={errors.images?.message}
            />
          )}
        />
      </Card>

      <Card>
        <CardHeader title="Organization" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Select label="Category" error={errors.categoryId?.message} {...register("categoryId")}>
            <option value="">Select category</option>
            {catOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </Select>
          <Select label="Brand" error={errors.brandId?.message} {...register("brandId")}>
            <option value="">No brand</option>
            {brandOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </Select>
          <Input
            label="Tags"
            hint="Separate with commas. Up to 10 tags."
            error={errors.tags?.message}
            className="sm:col-span-2"
            {...register("tags")}
          />
        </div>
      </Card>

      <Card>
        <CardHeader title="Pricing and stock" description="All prices are in USD for now." />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input label="SKU" error={errors.sku?.message} {...register("sku")} />
          {hasVariants ? (
            <p className="rounded-lg bg-surface p-3 text-sm text-ink/70 sm:col-span-2">
              This product has variants, so price, discount and stock are set for each variant
              below. The product shows the lowest variant price and the total stock.
            </p>
          ) : (
            <>
              <Input
                label="Stock"
                type="number"
                min={0}
                error={errors.stock?.message}
                {...register("stock")}
              />
              <Input
                label="Price (USD)"
                inputMode="decimal"
                placeholder="19.99"
                error={errors.price?.message}
                {...register("price")}
              />
              <Select
                label="Discount"
                error={errors.discountType?.message}
                {...register("discountType")}
              >
                <option value="none">No discount</option>
                <option value="percent">Percentage (%)</option>
                <option value="fixed">Fixed amount (USD)</option>
              </Select>
              {discountType !== "none" && (
                <Input
                  label={discountType === "percent" ? "Discount (%)" : "Discount amount (USD)"}
                  inputMode="decimal"
                  placeholder={discountType === "percent" ? "10" : "2.00"}
                  error={errors.discountValue?.message}
                  {...register("discountValue")}
                />
              )}
            </>
          )}
        </div>
      </Card>

      <Card>
        <CardHeader
          title="Variants"
          description="Use variants when the product comes in different colors, sizes, storage, materials or models. Each variant has its own SKU, price, stock and images."
        />
        <Controller
          name="variants"
          control={control}
          render={({ field }) => (
            <ProductVariantEditor
              value={field.value}
              onChange={field.onChange}
              errors={errors.variants}
            />
          )}
        />
      </Card>

      <Card>
        <CardHeader title="Specifications" description="Shown to customers as a details table." />
        <Controller
          name="specifications"
          control={control}
          render={({ field }) => (
            <ProductSpecificationEditor
              value={field.value}
              onChange={field.onChange}
              errors={errors.specifications}
            />
          )}
        />
      </Card>

      <Card>
        <CardHeader title="Product video (optional)" />
        <Input
          label="Video link"
          placeholder="https://www.youtube.com/watch?v=..."
          hint="YouTube or Vimeo link."
          error={errors.video?.message}
          {...register("video")}
        />
      </Card>

      <Card>
        <CardHeader title="Shipping information" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Weight (kg)"
            inputMode="decimal"
            error={errors.weightKg?.message}
            {...register("weightKg")}
          />
          <Input
            label="Handling time (days)"
            type="number"
            min={0}
            error={errors.handlingDays?.message}
            {...register("handlingDays")}
          />
          <Input
            label="Length (cm)"
            inputMode="decimal"
            error={errors.lengthCm?.message}
            {...register("lengthCm")}
          />
          <Input
            label="Width (cm)"
            inputMode="decimal"
            error={errors.widthCm?.message}
            {...register("widthCm")}
          />
          <Input
            label="Height (cm)"
            inputMode="decimal"
            error={errors.heightCm?.message}
            {...register("heightCm")}
          />
        </div>
      </Card>

      <Card>
        <CardHeader title="Search engine (SEO)" />
        <div className="space-y-4">
          <Input
            label="SEO title"
            hint="Up to 70 characters."
            error={errors.seoTitle?.message}
            {...register("seoTitle")}
          />
          <Textarea
            label="SEO description"
            rows={2}
            hint="Up to 160 characters."
            error={errors.seoDescription?.message}
            {...register("seoDescription")}
          />
        </div>
      </Card>

      <Card>
        <CardHeader title="Status" />
        <Select error={errors.status?.message} aria-label="Status" {...register("status")}>
          <option value="draft">Draft (not published)</option>
          <option value="approved">Published</option>
          <option value="archived">Archived</option>
          {isAdmin && <option value="suspended">Suspended</option>}
        </Select>
      </Card>

      <div className="flex justify-end gap-3">
        <Link
          href={listHref}
          className="inline-flex h-11 items-center rounded-lg border border-line bg-white px-4 text-sm font-medium text-navy hover:bg-surface"
        >
          Cancel
        </Link>
        <Button type="submit" loading={save.isPending}>
          {isEdit ? "Save changes" : "Create product"}
        </Button>
      </div>
    </form>
  );
}