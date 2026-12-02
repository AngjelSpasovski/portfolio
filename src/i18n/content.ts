import { en } from "./en";
import { mk } from "./mk";
import type { Locale, SiteContent } from "./types";

export type {
  CaseStudyLabels,
  CertificationItem,
  ExperienceItem,
  Locale,
  NavItem,
  PageMeta,
  ProjectItem,
  SiteContent,
  SkillGroup,
  UiLabels,
} from "./types";

export { getNav, isLocale, localeConfig, locales, type SectionKey } from "./locale-config";

export const content: Record<Locale, SiteContent> = { en, mk };
