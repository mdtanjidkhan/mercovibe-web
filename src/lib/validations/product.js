import { z } from "zod";
import { OPTION_NAMES } from "@/config/productOptions";

const moneyRegex = /^\d{1,7}(\.\d{1,2})?$/;
const skuRegex = /^[A-Za-z0-9][A-Za-z0-9_-]{2,39}$/;
const videoRegex = /^https?:\/\/(www\.|m\.)?(youtube\.com|youtu\.be|youtube-nocookie\.com|vimeo\.com|player\.vimeo\.com)\//i;

const optionalMeasure = z
  .string()
  .trim()
  .refine(
    (v) => v === "" || (/^\d+(\.\d+)?$/.test(v) && Number(v) <= 1000),
    "Enter a number between 0 and 1000"
  );

const imageItem = z.object({ url: z.string(), publicId: z.string() });

// discount এর নিয়ম: product ও variant দুই জায়গায় একই
function checkDiscount(ctx, { type, value, price, path }) {
  if (type === "percent") {
    if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 90) {
      ctx.addIssue({ code: "custom", path, message: "Enter a whole number from 1 to 90" });
    }
  } else if (type === "fixed") {
    const ok = moneyRegex.test(value) && Number(value) > 0 && Number(value) < Number(price || 0);
    if (!ok) {
      ctx.addIssue({ code: "custom", path, message: "Must be more than 0 and less than the price" });
    }
  }
}

const variantSchema = z
  .object({
    key: z.string(),
    id: z.string().optional(),
    options: z
      .array(
        z.object({
          name: z.enum(OPTION_NAMES),
          value: z.string().trim().min(1, "Enter a value").max(40, "Up to 40 characters"),
        })
      )
      .min(1)
      .max(3),
    sku: z.string().trim().regex(skuRegex, "3-40 letters, numbers, - or _ only"),
    price: z
      .string()
      .trim()
      .regex(moneyRegex, "Enter a valid price, e.g. 19.99")
      .refine((v) => Number(v) > 0, "Price must be greater than 0"),
    discountType: z.enum(["none", "percent", "fixed"]),
    discountValue: z.string().trim(),
    stock: z.coerce.number().int("Whole number only").min(0).max(1000000),
    images: z.array(imageItem).max(4),
  })
  .superRefine((v, ctx) => {
    checkDiscount(ctx, {
      type: v.discountType,
      value: v.discountValue,
      price: v.price,
      path: ["discountValue"],
    });
  });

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
    images: z.array(imageItem).max(8),
    categoryId: z.string().min(1, "Select a category"),
    brandId: z.string(),
    sku: z.string().trim().regex(skuRegex, "3-40 letters, numbers, - or _ only"),
    price: z.string().trim(),
    discountType: z.enum(["none", "percent", "fixed"]),
    discountValue: z.string().trim(),
    stock: z.coerce.number().int("Whole number only").min(0).max(1000000),
    variants: z.array(variantSchema).max(50),
    specifications: z
      .array(
        z.object({
          key: z.string().trim().min(1, "Enter a name").max(60, "Up to 60 characters"),
          value: z.string().trim().min(1, "Enter a value").max(200, "Up to 200 characters"),
        })
      )
      .max(20),
    video: z
      .string()
      .trim()
      .max(300)
      .refine((v) => v === "" || videoRegex.test(v), "Enter a YouTube or Vimeo link"),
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
    const hasVariants = d.variants.length > 0;

    // Variant না থাকলে product এর নিজের দাম লাগে
    if (!hasVariants) {
      if (!moneyRegex.test(d.price) || Number(d.price) <= 0) {
        ctx.addIssue({
          code: "custom",
          path: ["price"],
          message: "Enter a valid price greater than 0, e.g. 19.99",
        });
      }
      checkDiscount(ctx, {
        type: d.discountType,
        value: d.discountValue,
        price: d.price,
        path: ["discountValue"],
      });
    } else {
      const nameKey = (v) => v.options.map((o) => o.name).sort().join("|");
      const first = nameKey(d.variants[0]);
      const combos = new Set();
      const skus = new Set([d.sku.toUpperCase()]);

      d.variants.forEach((v, i) => {
        if (new Set(v.options.map((o) => o.name)).size !== v.options.length) {
          ctx.addIssue({
            code: "custom",
            path: ["variants", i, "options"],
            message: "Each option type can be used once",
          });
        } else if (nameKey(v) !== first) {
          ctx.addIssue({
            code: "custom",
            path: ["variants", i, "options"],
            message: "Use the same option types as the first variant",
          });
        }

        const combo = v.options
          .map((o) => `${o.name}:${o.value.toLowerCase()}`)
          .sort()
          .join("|");
        if (combos.has(combo)) {
          ctx.addIssue({
            code: "custom",
            path: ["variants", i, "options"],
            message: "Another variant already has these options",
          });
        }
        combos.add(combo);

        const sku = v.sku.toUpperCase();
        if (skus.has(sku)) {
          ctx.addIssue({
            code: "custom",
            path: ["variants", i, "sku"],
            message: "This SKU is already used in this product",
          });
        }
        skus.add(sku);
      });
    }

    const keys = new Set();
    d.specifications.forEach((s, i) => {
      const k = s.key.toLowerCase();
      if (keys.has(k)) {
        ctx.addIssue({ code: "custom", path: ["specifications", i, "key"], message: "Duplicate name" });
      }
      keys.add(k);
    });

    if (d.status === "approved" && d.images.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["images"],
        message: "Add at least one image to publish",
      });
    }
  });