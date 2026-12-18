import { getCollection, getCollectionEntry } from "@/services/api/collection.server";
import { draftContent } from "@/content/draft";
import type { Work } from "../schemas/work.schema";

export async function getWorks(): Promise<Work[]> {
  return getCollection("works", draftContent.works);
}

export async function getWork(slug: string): Promise<Work | null> {
  return getCollectionEntry("works", slug, draftContent.works);
}
