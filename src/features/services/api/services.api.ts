import { createCollectionApi } from "@/services/api/collection";
import type { Service, ServiceValues } from "../schemas/service.schema";

export const servicesApi = {
  ...createCollectionApi<Service, ServiceValues>("services"),
};
