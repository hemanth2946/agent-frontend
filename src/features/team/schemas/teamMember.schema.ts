import { z } from "zod";
import { media, order, text } from "@/lib/collection-fields";

export const teamMemberSchema = z.object({
  name: text(120),
  role: text(120),
  photo: media,
  order: order,
});
export type TeamMemberValues = z.infer<typeof teamMemberSchema>;
export type TeamMember = TeamMemberValues & { id: string };
