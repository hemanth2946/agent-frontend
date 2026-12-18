import { z } from "zod";
import { order, text } from "@/lib/collection-fields";

export const serviceSchema = z.object({
  title: text(120),
  icon: text(80),
  description: text(2000),
  order: order,
});
export type ServiceValues = z.infer<typeof serviceSchema>;
export type Service = ServiceValues & { id: string };
