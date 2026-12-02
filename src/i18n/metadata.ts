import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { assetPath } from "@/lib/asset-path";
import { content, localeConfig, locales, type Locale } from "./content";

const pagePath = (locale: Locale) => `/portfolio${localeConfig[locale].path}/`;

export function buildPageMetadata(locale: Locale): Metadata {
  const { meta } = content[locale];
  const url = pagePath(locale);
  const imageUrl = assetPath(siteConfig.paths.ogImage);

  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(locales.map((item) => [item, pagePath(item)])),
    },
    openGraph: {
      title: meta.title,
      description: meta.socialDescription,
      url,
      locale: meta.ogLocale,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.socialDescription,
      images: [imageUrl],
    },
  };
}
