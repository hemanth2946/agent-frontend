import { apiClient } from "./apiClient";

import type { CollectionList, CollectionResponse } from "@/types/collections";

export function createCollectionApi<T, Values>(name: string) {
  const admin = `/web/admin/${name}`;
  return {
    name,
    list(page = 1, limit = 20) {
      return apiClient.get<CollectionList<T>>(`/web/${name}?page=${page}&limit=${limit}`);
    },
    adminList(page = 1) {
      return apiClient.get<CollectionList<T>>(`${admin}?page=${page}`);
    },
    create(values: Values) {
      return apiClient.post<CollectionResponse<T>>(admin, values);
    },
    update(id: string, values: Partial<Values>) {
      return apiClient.patch<CollectionResponse<T>>(`${admin}/${encodeURIComponent(id)}`, values);
    },
    remove(id: string) {
      return apiClient.delete<{ success: true }>(`${admin}/${encodeURIComponent(id)}`);
    },
  };
}
