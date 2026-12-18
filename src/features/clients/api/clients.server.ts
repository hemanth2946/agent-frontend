import { getCollection } from "@/services/api/collection.server";
import { draftContent } from "@/content/draft";
import type { Client } from "../schemas/client.schema";

export async function getClients(): Promise<Client[]> {
  return getCollection("clients", draftContent.clients);
}
