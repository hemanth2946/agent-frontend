import { useCollectionList } from "@/hooks/useCollection";
import { teamApi } from "./team.api";

export function useTeam(page = 1, admin = false) {
  return useCollectionList("team", page, () => teamApi[admin ? "adminList" : "list"](page), admin);
}
