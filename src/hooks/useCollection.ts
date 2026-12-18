import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CollectionList } from "@/types/collections";

export function useCollectionList<T>(
  name: string,
  page: number,
  fetchList: () => Promise<CollectionList<T>>,
  admin = false,
) {
  return useQuery({ queryKey: [name, admin ? "admin" : "list", page], queryFn: fetchList });
}

export function useCollectionMutations<T>(api: {
  name: string;
  create(values: T): Promise<unknown>;
  update(id: string, values: T): Promise<unknown>;
  remove(id: string): Promise<unknown>;
}) {
  const client = useQueryClient();
  const refresh = () => client.invalidateQueries({ queryKey: [api.name] });
  return {
    save: useMutation({
      mutationFn: ({ id, values }: { id?: string; values: T }) =>
        id ? api.update(id, values) : api.create(values),
      onSuccess: refresh,
    }),
    remove: useMutation({ mutationFn: (id: string) => api.remove(id), onSuccess: refresh }),
  };
}
