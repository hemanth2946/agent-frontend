import { createCollectionApi } from "@/services/api/collection";
import { apiClient } from "@/services/api/apiClient";
import type { CollectionResponse } from "@/types/collections";
import type { Work, WorkValues } from "../schemas/work.schema";

export const worksApi = {
  ...createCollectionApi<Work, WorkValues>("works"),
  getBySlug(slug: string) {
    return apiClient.get<CollectionResponse<Work>>(`/web/works/${encodeURIComponent(slug)}`);
  },
};
