import { z } from "zod";
import { passwordRule } from "./auth";
import { imageField } from "./catalog";

const permissionsField = z.array(z.string()).min(1, "Select at least one permission");

export const inviteSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email"),
  permissions: permissionsField,
});

export const editPermissionsSchema = z.object({ permissions: permissionsField });

export const acceptInviteSchema = z
  .object({
    password: passwordRule,
    confirmPassword: z.string().min(1, "Please confirm your password"),
    country: z.string().min(1, "Please select your country"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const officialStoreSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  description: z.string().trim().max(1000),
  contactEmail: z
    .string()
    .trim()
    .refine((v) => v === "" || z.string().email().safeParse(v).success, "Enter a valid email"),
  logo: imageField,
  banner: imageField,
});