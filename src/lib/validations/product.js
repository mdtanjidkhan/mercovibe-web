import { z } from "zod";

const moneyRegex = /^\d{1,7}(\.\d{1,2})?$/;

const optionalMeasure = z
  .string()
  .trim()
  .refine(
    (v) => v === "" || (/^\d+(\.\d+)?$/.test(v) && Number(v) <= 1000),
    "Enter a number between 0 and 1000"
  );

export const productSchema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(150),
    slug: z
      .string()
      .trim()
      .refine(
        (v) => v === "" || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v),
        "Use lowercase letters, numbers and hyphens only"
      ),
    shortDescription: z.string().trim().max(300, "Up to 300 characters"),
    description: z.string().trim().max(10000),
    images: z.array(z.object({ url: z.string(), publicId: z.string() })).max(8),
    categoryId: z.string().min(1, "Select a category"),
    brandId: z.string(),
    sku: z
      .string()
      .trim()
      .regex(/^[A-Za-z0-9][A-Za-z0-9_-]{2,39}$/, "3-40 letters, numbers, - or _ only"),
    price: z
      .string()
      .trim()
      .regex(moneyRegex, "Enter a valid price, e.g. 19.99")
      .refine((v) => Number(v) > 0, "Price must be greater than 0"),
    discountType: z.enum(["none", "percent", "fixed"]),
    discountValue: z.string().trim(),
    stock: z.coerce.number().int("Whole number only").min(0).max(1000000),
    tags: z.string().trim().max(300),
    weightKg: optionalMeasure,
    lengthCm: optionalMeasure,
    widthCm: optionalMeasure,
    heightCm: optionalMeasure,
    handlingDays: z.coerce.number().int("Whole number only").min(0).max(30),
    seoTitle: z.string().trim().max(70, "Up to 70 characters"),
    seoDescription: z.string().trim().max(160, "Up to 160 characters"),
    status: z.enum(["draft", "approved", "archived", "suspended"]),
  })
  .superRefine((d, ctx) => {
    if (d.discountType === "percent") {
      if (!/^\d+$/.test(d.discountValue) || Number(d.discountValue) < 1 || Number(d.discountValue) > 90) {
        ctx.addIssue({
          code: "custom",
          path: ["discountValue"],
          message: "Enter a whole number from 1 to 90",
        });
      }
    }
    if (d.discountType === "fixed") {
      const ok =
        moneyRegex.test(d.discountValue) &&
        Number(d.discountValue) > 0 &&
        Number(d.discountValue) < Number(d.price || 0);
      if (!ok) {
        ctx.addIssue({
          code: "custom",
          path: ["discountValue"],
          message: "Must be more than 0 and less than the price",
        });
      }
    }
    if (d.status === "approved" && d.images.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["images"],
        message: "Add at least one image to publish",
      });
    }
  });