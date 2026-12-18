import { getCollection } from "@/services/api/collection.server";
import { draftContent } from "@/content/draft";
import type { TeamMember } from "../schemas/teamMember.schema";

export async function getTeam(): Promise<TeamMember[]> {
  return getCollection("team", draftContent.team);
}
