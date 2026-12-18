import { getCollection } from "@/services/api/collection.server";
import { draftContent } from "@/content/draft";
import type { Service } from "../schemas/service.schema";

export async function getServices(): Promise<Service[]> {
  return getCollection("services", draftContent.services);
}
