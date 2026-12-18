import { useQuery } from "@tanstack/react-query";
import { useCollectionList } from "@/hooks/useCollection";
import { worksApi } from "./works.api";

export function useWorks(page = 1, admin = false) {
  return useCollectionList(
    "works",
    page,
    () => worksApi[admin ? "adminList" : "list"](page),
    admin,
  );
}

export function useWorkBySlug(slug: string) {
  return useQuery({
    queryKey: ["works", "detail", slug],
    queryFn: () => worksApi.getBySlug(slug),
    enabled: !!slug,
  });
}
