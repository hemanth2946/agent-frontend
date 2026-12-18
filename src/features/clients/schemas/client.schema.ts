import { z } from "zod";
import { media, order, text } from "@/lib/collection-fields";

export const clientSchema = z.object({
  name: text(120),
  logo: media,
  order: order,
});
export type ClientValues = z.infer<typeof clientSchema>;
export type Client = ClientValues & { id: string };
