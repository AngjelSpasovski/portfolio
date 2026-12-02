import {
  Code2,
  Cpu,
  Database,
  Network,
  Sparkles,
  Wrench,
} from "lucide-react";

import { siteConfig } from "@/config/site";
import {
  getExperienceYearsLabel,
  localized,
  portfolioData,
  type SkillIconKey,
} from "@/data/portfolio-data";
import type { Locale } from "./types";

export const sharedSocial = {
  github: siteConfig.links.github,
  linkedin: siteConfig.links.linkedin,
  email: `mailto:${siteConfig.emailAddress}`,
};

export const skillIcons = {
  code: Code2,
  sparkles: Sparkles,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
  network: Network,
} satisfies Record<SkillIconKey, typeof Code2>;

export function getStats(locale: Locale) {
  const experienceValue = getExperienceYearsLabel();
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

export function getExperience(locale: Locale) {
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

export function getSkills(locale: Locale) {
  return portfolioData.skills.map((group) => ({
    title: localized(group.title, locale),
    icon: skillIcons[group.icon],
    items: group.items[locale],
  }));
}

export function getProjects(locale: Locale) {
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
      categoryLabel: categories[project.category][locale],
      title: project.title,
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

export function getCertifications(locale: Locale) {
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
