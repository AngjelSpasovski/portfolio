import type { Locale } from "./types";

export const localeConfig = {
  en: {
    path: "/en",
    sectionIds: {
      home: "home",
      about: "about",
      experience: "experience",
      skills: "skills",
      projects: "projects",
      certifications: "certifications",
      contact: "contact",
    },
  },
  mk: {
    path: "/mk",
    sectionIds: {
      home: "pochetok",
      about: "za-mene",
      experience: "iskustvo",
      skills: "veshtini",
      projects: "proekti",
      certifications: "sertifikati",
      contact: "kontakt",
    },
  },
} as const;

export type SectionKey = keyof (typeof localeConfig)[Locale]["sectionIds"];

export function getNav(locale: Locale, labels: Record<SectionKey, string>) {
  return Object.entries(localeConfig[locale].sectionIds).map(([key, id]) => ({
    label: labels[key as SectionKey],
    href: `#${id}`,
  }));
}

export const locales = Object.keys(localeConfig) as Locale[];

export function isLocale(value: string): value is Locale {
  return value in localeConfig;
}
