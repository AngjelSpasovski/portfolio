import {
  BriefcaseBusiness,
  GraduationCap,
  Languages,
  MapPin,
} from "lucide-react";

import { getProfileHeadline, portfolioData } from "@/data/portfolio-data";
import { getNav } from "./locale-config";
import {
  getCertifications,
  getExperience,
  getProjects,
  getSkills,
  getStats,
  sharedSocial,
} from "./selectors";
import type { SiteContent } from "./types";

export const en: SiteContent = {
  locale: "en",
  meta: {
    title: "Angjel Spasovski - Software Engineer",
    description:
      "Software Engineer portfolio focused on frontend engineering, enterprise web applications, and practical product work.",
    socialDescription: "Frontend engineering, enterprise web applications, and practical product work.",
    ogLocale: "en_US",
  },
  switchLabel: "MK",
  ui: {
    skipToContent: "Skip to content",
    roleLabel: "Software Engineer",
    backToTop: "Back to top",
    navigation: {
      primary: "Primary navigation",
      mobile: "Mobile navigation",
      open: "Open navigation",
      close: "Close navigation",
    },
    theme: {
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
    },
    languageSwitch: "Switch language to Macedonian",
  },
  social: sharedSocial,
  nav: getNav("en", {
    home: "Home",
    about: "About",
    experience: "Experience",
    skills: "Skills",
    projects: "Projects",
    certifications: "Certs",
    contact: "Contact",
  }),
  hero: {
    badge: "Senior Frontend Engineer",
    eyebrow: "Angular · data-heavy enterprise applications",
    title: "Angjel",
    highlight: "Spasovski",
    description: getProfileHeadline("en"),
    primaryCta: "View work",
    secondaryCta: "Get in touch",
    cvCta: "CV in English",
    atsCvCta: "ATS CV in English",
    atsCvHint: "Applying through an applicant tracking system? Use the plain version without a photo:",
    cvDownloadName: "angjel-spasovski-cv-en.pdf",
    atsCvDownloadName: "angjel-spasovski-ats-cv-en.pdf",
    stats: getStats("en"),
  },
  about: {
    tag: "01 / About",
    title: "Reliable frontend work for complex products.",
    paragraphs: [
      ...portfolioData.profile.summary.en,
      "Along the way I also worked as an IT administrator, looking after infrastructure, networks, and user support. It taught me how software holds up once people depend on it every day.",
    ],
    focusLabel: "Practical focus",
    focusItems: ["Frontend UI", "Software design", "Product maintenance"],
    facts: [
      { label: "Current role", value: "Software Engineer @ CYBERTEC", icon: BriefcaseBusiness },
      { label: "Location", value: portfolioData.profile.location.en, icon: MapPin },
      { label: "Education", value: "BSc Computer Science, UKIM (2010-2014)", icon: GraduationCap },
      { label: "Languages", value: "English (C2), Macedonian", icon: Languages },
    ],
  },
  experience: {
    tag: "02 / Experience",
    title: "Work history",
    subtitle:
      `Frontend work on long-running enterprise products since ${portfolioData.profile.careerStartYear}, with a stint in IT administration.`,
    currentLabel: "Current",
    items: getExperience("en"),
  },
  skills: {
    tag: "03 / Skills",
    title: "Technical stack",
    subtitle:
      "Technologies and tools I work with, grouped by area.",
    coreFocusLabel: "Core focus",
    groups: getSkills("en"),
  },
  projects: {
    tag: "04 / Projects",
    title: "Selected work",
    subtitle:
      "Live products and enterprise work. Private products are shown without links to the code.",
    visitLabel: "Visit project",
    privateLabel: "Private product",
    caseStudyLabels: {
      trigger: "View case study",
      close: "Close project details",
      context: "Context",
      role: "Role",
      challenge: "Challenge",
      contribution: "Contribution",
      outcome: "Outcome",
      technologies: "Full technology stack",
      visit: "Visit live project",
    },
    items: getProjects("en"),
  },
  certifications: {
    tag: "05 / Credentials",
    title: "Certifications",
    subtitle: "Selected certifications from frontend development, AI tooling, and networking foundations.",
    courseLabel: "View course",
    credentialLabel: "View credential",
    showAllLabel: "View all certificates",
    showFewerLabel: "Show fewer certificates",
    items: getCertifications("en"),
  },
  contact: {
    tag: "06 / Contact",
    title: "Have a frontend role or project in mind?",
    text: "I'm open to frontend and software engineering roles, especially Angular work on data-heavy products. Email is the fastest way to reach me.",
    directEmailLabel: "Direct email",
    emailLabel: "Email",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },
  footer: "Software Engineer based in Skopje, Macedonia.",
};
