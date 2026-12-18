import { z } from "zod";
import { optionalMedia, text } from "@/lib/collection-fields";

export const testimonialSchema = z.object({
  name: text(120),
  role: text(120),
  company: text(120),
  quote: text(2000),
  photo: optionalMedia,
});
export type TestimonialValues = z.infer<typeof testimonialSchema>;
export type Testimonial = TestimonialValues & { id: string };
