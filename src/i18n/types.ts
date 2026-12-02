import type { LucideIcon } from "lucide-react";
import type { ProjectVisualId } from "@/data/portfolio-data";

export type Locale = "en" | "mk";

export type NavItem = {
  label: string;
  href: string;
};

export type ExperienceItem = {
  role: string;
  company: string;
  current: boolean;
  employmentType?: string;
  period: string;
  location: string;
  summary: string;
  tags: string[];
};

export type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

export type ProjectItem = {
  id: string;
  categoryLabel: string;
  title: string;
  period: string;
  company: string;
  description: string;
  stack: string[];
  technologies: string[];
  caseStudy: {
    context: string;
    role: string;
    challenge: string;
    contribution: string;
    outcome: string;
  };
  href?: string;
  visualId: ProjectVisualId;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
  courseUrl?: string;
  credentialUrl?: string;
};

export type UiLabels = {
  skipToContent: string;
  roleLabel: string;
  backToTop: string;
  navigation: {
    primary: string;
    mobile: string;
    open: string;
    close: string;
  };
  theme: {
    switchToLight: string;
    switchToDark: string;
  };
  languageSwitch: string;
};

export type CaseStudyLabels = {
  trigger: string;
  close: string;
  context: string;
  role: string;
  challenge: string;
  contribution: string;
  outcome: string;
  technologies: string;
  visit: string;
};

export type PageMeta = {
  title: string;
  description: string;
  socialDescription: string;
  ogLocale: string;
};

export type SiteContent = {
  locale: Locale;
  meta: PageMeta;
  ui: UiLabels;
  switchLabel: string;
  nav: NavItem[];
  social: {
    github: string;
    linkedin: string;
    email: string;
  };
  hero: {
    badge: string;
    eyebrow: string;
    title: string;
    highlight: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    cvCta: string;
    atsCvCta: string;
    atsCvHint: string;
    cvDownloadName: string;
    atsCvDownloadName: string;
    stats: { value: string; label: string }[];
  };
  about: {
    tag: string;
    title: string;
    paragraphs: string[];
    focusLabel: string;
    focusItems: string[];
    facts: { label: string; value: string; icon: LucideIcon }[];
  };
  experience: {
    tag: string;
    title: string;
    subtitle: string;
    currentLabel: string;
    items: ExperienceItem[];
  };
  skills: {
    tag: string;
    title: string;
    subtitle: string;
    coreFocusLabel: string;
    groups: SkillGroup[];
  };
  projects: {
    tag: string;
    title: string;
    subtitle: string;
    visitLabel: string;
    privateLabel: string;
    caseStudyLabels: CaseStudyLabels;
    items: ProjectItem[];
  };
  certifications: {
    tag: string;
    title: string;
    subtitle: string;
    courseLabel: string;
    credentialLabel: string;
    showAllLabel: string;
    showFewerLabel: string;
    items: CertificationItem[];
  };
  contact: {
    tag: string;
    title: string;
    text: string;
    directEmailLabel: string;
    emailLabel: string;
    githubLabel: string;
    linkedinLabel: string;
  };
  footer: string;
};
