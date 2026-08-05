import { z } from "zod";
import { ASSET_CATEGORIES } from "@/types/asset";

export const assetSchema = z.object({
  asset_name: z
    .string()
    .trim()
    .min(1, "Asset name is required")
    .max(200, "Asset name must be under 200 characters"),
  asset_category: z.enum(ASSET_CATEGORIES, {
    errorMap: () => ({ message: "Select a valid category" }),
  }),
  asset_description: z
    .string()
    .trim()
    .max(2000, "Description must be under 2000 characters")
    .optional()
    .or(z.literal("")),
  asset_serial_number: z
    .string()
    .trim()
    .min(1, "Serial number is required")
    .max(120, "Serial number must be under 120 characters"),
});

export type AssetFormValues = z.infer<typeof assetSchema>;

export const authSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
});

export type AuthFormValues = z.infer<typeof authSchema>;
