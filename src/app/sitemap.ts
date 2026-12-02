import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { locales } from "@/i18n/locale-config";

export const dynamic = "force-static";

const lastModified = new Date("2026-06-15");
const localeUrl = (locale: string) => `${siteConfig.siteUrl}/${locale}/`;
const languages = Object.fromEntries(locales.map((locale) => [locale, localeUrl(locale)]));

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale, index) => ({
    url: localeUrl(locale),
    lastModified,
    changeFrequency: "monthly",
    priority: index === 0 ? 1 : 0.9,
    alternates: { languages },
  }));
}
