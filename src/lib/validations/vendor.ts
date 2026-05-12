import { z } from "zod";

export const FOOD_CATEGORIES = [
  "North Indian",
  "South Indian",
  "Chinese",
  "Chaat",
  "Snacks",
  "Rolls & Wraps",
  "Momos",
  "Biryani",
  "Dosa",
  "Pav Bhaji",
  "Vada Pav",
  "Juice & Shakes",
  "Sweets & Desserts",
  "Tea & Coffee",
  "Tibetan",
  "Mughlai",
  "Other",
] as const;

export const VendorOnboardingSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Stall name must be at least 3 characters." })
    .max(150, { message: "Stall name must be at most 150 characters." })
    .trim(),
  category: z
    .string()
    .min(1, { message: "Please select a food category." }),
  city: z
    .string()
    .min(2, { message: "City is required." })
    .max(100)
    .trim(),
  area: z
    .string()
    .min(2, { message: "Area/locality is required." })
    .max(255)
    .trim(),
  address: z
    .string()
    .min(5, { message: "Address must be at least 5 characters." })
    .max(500)
    .trim(),
});

export type VendorOnboardingInput = z.infer<typeof VendorOnboardingSchema>;
