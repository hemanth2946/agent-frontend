import { createCollectionApi } from "@/services/api/collection";
import type { TeamMember, TeamMemberValues } from "../schemas/teamMember.schema";

export const teamApi = {
  ...createCollectionApi<TeamMember, TeamMemberValues>("team"),
};
