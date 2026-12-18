import { z } from "zod";
import { plans } from "@/config/site";
import { programs } from "@/config/content";

export const interestOptions = [
  "General enquiry",
  ...plans.map((p) => `${p.name} membership`),
  ...programs.map((p) => p.name),
] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80, "Keep your name under 80 characters."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9][0-9\s-]{7,16}$/, "Enter a phone number with 8 to 15 digits."),
  email: z
    .string()
    .trim()
    .max(120)
    .refine((v) => v === "" || z.string().email().safeParse(v).success, "Enter a valid email address, or leave it empty."),
  interest: z.string().refine((v) => (interestOptions as readonly string[]).includes(v), "Choose what you're interested in."),
  message: z.string().trim().max(1000, "Keep your message under 1,000 characters."),
  /** Honeypot: real visitors never see or fill this field. Any value is accepted here so the API can drop it silently. */
  company: z.string().max(200).optional(),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;

export function enquiryToText(e: Enquiry) {
  return [
    `New enquiry — The Strength Culture`,
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    e.email ? `Email: ${e.email}` : null,
    `Interested in: ${e.interest}`,
    e.message ? `Message: ${e.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}
