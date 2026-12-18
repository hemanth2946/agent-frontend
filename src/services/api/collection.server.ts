import { logger } from "@/lib/logger";
import { isApiError } from "./errors";
import { serverFetch } from "./server";
import type { CollectionList, CollectionResponse } from "@/types/collections";

const demo =
  process.env.AGENCY_DEMO_CONTENT === "true" ||
  (process.env.AGENCY_DEMO_CONTENT !== "false" && !process.env.NEXT_PUBLIC_API_URL);

async function fetchCollection<T>(name: string): Promise<T[]> {
  const options = { revalidate: 60, tags: [name] };
  const first = await serverFetch<CollectionList<T>>(`/web/${name}?limit=100`, options);
  const remaining = Math.ceil(first.total / first.limit) - 1;
  if (remaining <= 0) return first.data;

  const pages = await Promise.all(
    Array.from({ length: remaining }, (_, index) =>
      serverFetch<CollectionList<T>>(`/web/${name}?limit=100&page=${index + 2}`, options),
    ),
  );
  return [...first.data, ...pages.flatMap(({ data }) => data)];
}

// A single collection failing (backend hiccup, timeout, etc.) shouldn't take
// the whole page down — fall back to an empty list and let the page render
// without that section rather than throwing past the caller.
export async function getCollection<T>(name: string, draft: T[]): Promise<T[]> {
  if (demo) return draft;
  try {
    return await fetchCollection<T>(name);
  } catch (error) {
    logger.error(`Failed to load collection "${name}"`, { error });
    return [];
  }
}

export async function getCollectionEntry<T extends { slug: string }>(
  name: string,
  slug: string,
  draft: T[],
): Promise<T | null> {
  if (demo) return draft.find((entry) => entry.slug === slug) ?? null;
  try {
    const response = await serverFetch<CollectionResponse<T>>(
      `/web/${name}/${encodeURIComponent(slug)}`,
      { revalidate: 60, tags: [name, `${name}:${slug}`] },
    );
    return response.data;
  } catch (error) {
    if (isApiError(error) && error.statusCode === 404) return null;
    throw error;
  }
}
