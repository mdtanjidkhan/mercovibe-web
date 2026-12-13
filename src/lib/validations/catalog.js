import { z } from "zod";

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const slugField = z
  .string()
  .trim()
  .refine((v) => v === "" || slugRegex.test(v), "Use lowercase letters, numbers and hyphens only");

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  nameBn: z.string().trim().max(80),
  slug: slugField,
  parentId: z.string(),
  description: z.string().trim().max(500),
  status: z.enum(["active", "inactive"]),
  sortOrder: z.coerce.number().int("Must be a whole number").min(0).max(9999),
});

export const brandSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  slug: slugField,
  description: z.string().trim().max(500),
  website: z
    .string()
    .trim()
    .refine((v) => v === "" || /^https?:\/\//i.test(v), "Must start with http:// or https://"),
  status: z.enum(["active", "inactive"]),
});