import { createCollectionApi } from "@/services/api/collection";
import type { Testimonial, TestimonialValues } from "../schemas/testimonial.schema";

export const testimonialsApi = {
  ...createCollectionApi<Testimonial, TestimonialValues>("testimonials"),
};
