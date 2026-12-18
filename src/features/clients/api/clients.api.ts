import { createCollectionApi } from "@/services/api/collection";
import type { Client, ClientValues } from "../schemas/client.schema";

export const clientsApi = {
  ...createCollectionApi<Client, ClientValues>("clients"),
};
