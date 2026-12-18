import { createCollectionApi } from "@/services/api/collection";
import { apiClient } from "@/services/api/apiClient";
import type { CollectionResponse } from "@/types/collections";
import type { Lead, LeadValues } from "../schemas/lead.schema";

export const leadsApi = {
  ...createCollectionApi<Lead, LeadValues>("leads"),
  submit(values: LeadValues) {
    return apiClient.post<CollectionResponse<{ id: string }>>("/web/leads", values);
  },
};
