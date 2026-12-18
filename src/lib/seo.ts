import type { Metadata } from "next";
import { env } from "@/config/env";
import { PRODUCT_DESCRIPTION } from "@/config/constants";

interface BuildMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

export function buildMetadata({
  title,
  description = PRODUCT_DESCRIPTION,
  path = "/",
  image = "/opengraph-image",
}: BuildMetadataOptions = {}): Metadata {
  const siteName = env.NEXT_PUBLIC_SITE_NAME;
  const url = new URL(path, env.NEXT_PUBLIC_APP_URL);
  const pageTitle = title ? `${title} | ${siteName}` : siteName;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName,
      images: [{ url: image, width: 1200, height: 630 }],
      locale: "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title: pageTitle, description, images: [image] },
  };
}
