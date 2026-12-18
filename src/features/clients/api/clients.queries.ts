import { useCollectionList } from "@/hooks/useCollection";
import { clientsApi } from "./clients.api";

export function useClients(page = 1, admin = false) {
  return useCollectionList(
    "clients",
    page,
    () => clientsApi[admin ? "adminList" : "list"](page),
    admin,
  );
}
