import { z } from "zod";

export const projectTypes = ["remake", "custom", "software", "mobile", "automation", "seo", "maintenance", "other"] as const;
export const budgets = ["under1k", "1to2_5k", "2_5to5k", "5kplus", "unsure"] as const;
export const timelines = ["asap", "1to3", "3plus", "flexible"] as const;
export const serviceOptions = ["design", "development", "seo", "multilingual", "automation", "maintenance"] as const;

/**
 * Shared client + server validation. Error messages are translation KEYS
 * (contact.form.errors.*) so the client can localize them.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "nameRequired").max(120, "nameRequired"),
  email: z.string().trim().email("emailInvalid").max(200, "emailInvalid"),
  phone: z
    .string()
    .trim()
    .max(40, "phoneInvalid")
    .refine((v) => v === "" || /^[+()\d\s.-]{7,}$/.test(v), "phoneInvalid"),
  company: z.string().trim().max(160),
  projectType: z.enum(projectTypes, { message: "projectTypeRequired" }),
  services: z.array(z.enum(serviceOptions)),
  budget: z.union([z.enum(budgets), z.literal("")]),
  timeline: z.union([z.enum(timelines), z.literal("")]),
  message: z.string().trim().min(20, "messageShort").max(4000, "messageLong"),
  consent: z.literal(true, { message: "consentRequired" }),
  /** Honeypot — must stay empty. Hidden from people and assistive tech. */
  website: z.string().max(0),
  locale: z.string().max(10),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
