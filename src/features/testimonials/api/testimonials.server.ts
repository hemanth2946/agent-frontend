import { getCollection } from "@/services/api/collection.server";
import { draftContent } from "@/content/draft";
import type { Testimonial } from "../schemas/testimonial.schema";

export async function getTestimonials(): Promise<Testimonial[]> {
  return getCollection("testimonials", draftContent.testimonials);
}
