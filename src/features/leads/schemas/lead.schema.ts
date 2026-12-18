import { z } from "zod";
import { optionalText, text } from "@/lib/collection-fields";

export const leadSchema = z.object({
  name: text(120),
  email: z.email().max(254),
  company: optionalText(120),
  budget: optionalText(80),
  service: text(120),
  message: text(4000),
});
export type LeadValues = z.infer<typeof leadSchema>;
export type Lead = LeadValues & { id: string; createdAt: string };
