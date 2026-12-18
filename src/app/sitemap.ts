import type { MetadataRoute } from "next";
import { env } from "@/config/env";
import { getWorks } from "@/features/works/server";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const works = await getWorks();
  return [
    "/",
    "/work",
    "/services",
    "/about",
    "/contact",
    ...works.map((work) => `/work/${work.slug}`),
  ].map((path) => ({ url: new URL(path, env.NEXT_PUBLIC_APP_URL).href }));
}
