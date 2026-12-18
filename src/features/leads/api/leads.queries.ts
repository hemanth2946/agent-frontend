import { useMutation } from "@tanstack/react-query";
import { useCollectionList } from "@/hooks/useCollection";
import { leadsApi } from "./leads.api";

export function useLeads(page = 1) {
  return useCollectionList("leads", page, () => leadsApi.adminList(page), true);
}

export function useSubmitLead() {
  return useMutation({ mutationFn: leadsApi.submit });
}
