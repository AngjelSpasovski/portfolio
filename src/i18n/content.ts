import {
  BriefcaseBusiness,
  Code2,
  Cpu,
  Database,
  GraduationCap,
  Languages,
  MapPin,
  Network,
  Sparkles,
  Wrench,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import { localized, portfolioData, type SkillIconKey } from "@/data/portfolio-data";
import type { Locale, SiteContent } from "./types";

export type {
  CertificationItem,
  ExperienceItem,
  Locale,
  NavItem,
  ProjectItem,
  SiteContent,
  SkillGroup,
} from "./types";

const sharedSocial = {
  github: siteConfig.links.github,
  linkedin: siteConfig.links.linkedin,
  email: `mailto:${siteConfig.emailAddress}`,
};

const skillIcons = {
  code: Code2,
  sparkles: Sparkles,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
  network: Network,
} satisfies Record<SkillIconKey, typeof Code2>;

function getStats(locale: Locale) {
  const years = new Date().getUTCFullYear() - portfolioData.profile.careerStartYear;
  const experienceValue = `${Math.max(10, Math.floor(years / 10) * 10)}+`;
  const operaMes = portfolioData.projects.find((project) => project.id === "opera-mes");
  const operaMesStartYear = Number(operaMes?.period.en.match(/\d{4}/)?.[0]);
  const operaMesValue = String(new Date().getUTCFullYear() - operaMesStartYear);
  const dbStoreUsersValue =
    portfolioData.projects.find((project) => project.id === "dbstore")?.activeUsers ?? "";
  const liveProjectsValue = String(
    portfolioData.projects.filter((project) => project.status === "published" && project.links.live).length,
  );

  return locale === "mk"
    ? [
        { value: experienceValue, label: "Години искуство" },
        { value: operaMesValue, label: "Години на Opera MES" },
        { value: dbStoreUsersValue, label: "Корисници на DB Store" },
        { value: liveProjectsValue, label: "Проекти во живо" },
      ]
    : [
        { value: experienceValue, label: "Years experience" },
        { value: operaMesValue, label: "Years on Opera MES" },
        { value: dbStoreUsersValue, label: "DB Store users" },
        { value: liveProjectsValue, label: "Live projects" },
      ];
}

function getExperience(locale: Locale) {
  return portfolioData.experience.map((item) => ({
    role: localized(item.role, locale),
    company: item.company,
    current: item.current,
    employmentType: item.employmentType ? localized(item.employmentType, locale) : undefined,
    period: localized(item.period, locale),
    location: localized(item.location, locale),
    summary: localized(item.summary, locale),
    tags: item.tags,
  }));
}

function getSkills(locale: Locale) {
  return portfolioData.skills.map((group) => ({
    title: localized(group.title, locale),
    icon: skillIcons[group.icon],
    items: group.items[locale],
  }));
}

function getProjects(locale: Locale) {
  const categories = {
    product: { en: "Personal project", mk: "Личен проект" },
    enterprise: { en: "Enterprise project", mk: "Enterprise проект" },
    client: { en: "Client project", mk: "Клиентски проект" },
    learning: { en: "Learning project", mk: "Проект за учење" },
    "project-hub": { en: "Project Hub", mk: "Project Hub" },
  };
  return portfolioData.projects
    .filter((project) => project.status === "published")
    .sort((a, b) => Number(b.current) - Number(a.current) || a.sortOrder - b.sortOrder)
    .map((project) => ({
      id: project.id,
      current: project.current,
      categoryLabel: categories[project.category][locale],
      title: project.title,
      type: localized(project.type, locale),
      period: localized(project.period, locale),
      company: localized(project.company, locale),
      description: localized(project.summary, locale),
      stack: project.featuredTechnologies,
      technologies: project.technologies,
      caseStudy: {
        context: localized(project.caseStudy.context, locale),
        role: localized(project.caseStudy.role, locale),
        challenge: localized(project.caseStudy.challenge, locale),
        contribution: localized(project.caseStudy.contribution, locale),
        outcome: localized(project.caseStudy.outcome, locale),
      },
      href: project.links.live ?? project.links.repository,
      visualId: project.visualId,
    }));
}

function getCertifications(locale: Locale) {
  return [...portfolioData.certifications]
    .sort((a, b) => b.issuedYear - a.issuedYear)
    .map((certification) => ({
      title: certification.title,
      issuer: certification.issuer,
      date: localized(certification.date, locale),
      courseUrl: certification.courseUrl,
      credentialUrl: certification.credentialUrl,
    }));
}

export const content: Record<Locale, SiteContent> = {
  en: {
    locale: "en",
    langLabel: "EN",
    switchLabel: "MK",
    social: sharedSocial,
    nav: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Certs", href: "#certifications" },
      { label: "Contact", href: "#contact" },
    ],
    hero: {
      badge: "Senior Frontend Engineer",
      eyebrow: "Angular · data-heavy enterprise applications",
      title: "Angjel",
      highlight: "Spasovski",
      description:
        "Frontend engineer with 10+ years of experience building data-heavy enterprise applications in Angular: production analytics, dashboards, configurable interfaces, and the internal tooling behind them.",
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
      facts: [
        { label: "Current role", value: "Software Engineer @ CYBERTEC", icon: BriefcaseBusiness },
        { label: "Location", value: "Skopje, Macedonia", icon: MapPin },
        { label: "Education", value: "BSc Computer Science, UKIM (2010-2014)", icon: GraduationCap },
        { label: "Languages", value: "English (C2), Macedonian", icon: Languages },
      ],
    },
    experience: {
      tag: "02 / Experience",
      title: "Work history",
      subtitle:
        "Frontend work on long-running enterprise products since 2015, with a stint in IT administration.",
      items: getExperience("en"),
    },
    skills: {
      tag: "03 / Skills",
      title: "Technical stack",
      subtitle:
        "Technologies and tools I work with, grouped by area.",
      groups: getSkills("en"),
    },
    projects: {
      tag: "04 / Projects",
      title: "Selected work",
      subtitle:
        "Live products and enterprise work. Private products are shown without links to the code.",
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
      emailLabel: "Email",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
    },
    footer: "Software Engineer based in Skopje, Macedonia.",
  },

  mk: {
    locale: "mk",
    langLabel: "MK",
    switchLabel: "EN",
    social: sharedSocial,
    nav: [
      { label: "Почеток", href: "#pochetok" },
      { label: "За мене", href: "#za-mene" },
      { label: "Искуство", href: "#iskustvo" },
      { label: "Вештини", href: "#veshtini" },
      { label: "Проекти", href: "#proekti" },
      { label: "Сертификати", href: "#sertifikati" },
      { label: "Контакт", href: "#kontakt" },
    ],
    hero: {
      badge: "Senior Frontend Engineer",
      eyebrow: "Angular · enterprise апликации со многу податоци",
      title: "Анѓел",
      highlight: "Спасовски",
      description:
        "Frontend инженер со 10+ години искуство во градење enterprise апликации со многу податоци во Angular: анализа на производство, контролни табли, прилагодливи интерфејси и внатрешните алатки зад нив.",
      primaryCta: "Види проекти",
      secondaryCta: "Контакт",
      cvCta: "CV на македонски",
      atsCvCta: "ATS CV на македонски",
      atsCvHint: "Аплицирате преку систем за следење кандидати? Користете ја едноставната верзија без фотографија:",
      cvDownloadName: "angjel-spasovski-cv-mk.pdf",
      atsCvDownloadName: "angjel-spasovski-ats-cv-mk.pdf",
      stats: getStats("mk"),
    },
    about: {
      tag: "01 / За мене",
      title: "Стабилен frontend за сложени деловни производи.",
      paragraphs: [
        ...portfolioData.profile.summary.mk,
        "Во меѓувреме работев и како IT администратор, грижејќи се за инфраструктурата, мрежата и поддршката на корисниците. Тоа ме научи како се однесува софтверот кога луѓето секојдневно зависат од него.",
      ],
      facts: [
        { label: "Моментална улога", value: "Software Engineer @ CYBERTEC", icon: BriefcaseBusiness },
        { label: "Локација", value: "Скопје, Македонија", icon: MapPin },
        { label: "Образование", value: "BSc Computer Science, УКИМ (2010-2014)", icon: GraduationCap },
        { label: "Јазици", value: "Англиски (C2), Македонски", icon: Languages },
      ],
    },
    experience: {
      tag: "02 / Искуство",
      title: "Работно искуство",
      subtitle:
        "Frontend работа на долгорочни enterprise производи од 2015 година, со период во IT администрација.",
      items: getExperience("mk"),
    },
    skills: {
      tag: "03 / Вештини",
      title: "Технички стек",
      subtitle:
        "Технологии и алатки со кои работам, групирани по област.",
      groups: getSkills("mk"),
    },
    projects: {
      tag: "04 / Проекти",
      title: "Избрана работа",
      subtitle:
        "Производи во живо и enterprise работа. Приватните производи се прикажани без линк до кодот.",
      items: getProjects("mk"),
    },
    certifications: {
      tag: "05 / Сертификати",
      title: "Сертификати",
      subtitle: "Избрани сертификати за frontend развој, AI алатки и основи на мрежи.",
      courseLabel: "Види курс",
      credentialLabel: "Види сертификат",
      showAllLabel: "Види ги сите сертификати",
      showFewerLabel: "Прикажи помалку сертификати",
      items: getCertifications("mk"),
    },
    contact: {
      tag: "06 / Контакт",
      title: "Имате frontend улога или проект на ум?",
      text: "Отворен сум за frontend улоги и развој на софтвер, особено Angular на производи со многу податоци. Најбрзо ќе ме добиете преку е-пошта.",
      emailLabel: "Е-пошта",
      githubLabel: "GitHub",
      linkedinLabel: "LinkedIn",
    },
    footer: "Софтверски инженер од Скопје, Македонија.",
  },
};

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
