import { z } from "zod";
import { media, optionalMedia, order, text } from "@/lib/collection-fields";

export const workSchema = z.object({
  title: text(120),
  slug: text(120).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase words separated by hyphens."),
  client: text(120),
  category: text(80),
  cover: media,
  video: optionalMedia,
  challenge: text(4000),
  idea: text(4000),
  results: z.array(text(300)).max(12),
  featured: z.boolean(),
  order: order,
});
export type WorkValues = z.infer<typeof workSchema>;
export type Work = WorkValues & { id: string };
