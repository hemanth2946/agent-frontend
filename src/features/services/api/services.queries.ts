import { useCollectionList } from "@/hooks/useCollection";
import { servicesApi } from "./services.api";

export function useServices(page = 1, admin = false) {
  return useCollectionList(
    "services",
    page,
    () => servicesApi[admin ? "adminList" : "list"](page),
    admin,
  );
}
