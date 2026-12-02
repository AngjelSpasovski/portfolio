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

export const mk: SiteContent = {
  locale: "mk",
  meta: {
    title: "Анѓел Спасовски - Софтверски инженер",
    description:
      "Portfolio страна за frontend инженеринг, enterprise web апликации и практични софтверски решенија.",
    socialDescription: "Frontend инженеринг, enterprise web апликации и практични софтверски решенија.",
    ogLocale: "mk_MK",
  },
  switchLabel: "EN",
  ui: {
    skipToContent: "Прескокни до содржината",
    roleLabel: "Софтверски инженер",
    backToTop: "Врати се на почеток",
    navigation: {
      primary: "Главна навигација",
      mobile: "Мобилна навигација",
      open: "Отвори навигација",
      close: "Затвори навигација",
    },
    theme: {
      switchToLight: "Префрли на светла тема",
      switchToDark: "Префрли на темна тема",
    },
    languageSwitch: "Промени го јазикот на англиски",
  },
  social: sharedSocial,
  nav: getNav("mk", {
    home: "Почеток",
    about: "За мене",
    experience: "Искуство",
    skills: "Вештини",
    projects: "Проекти",
    certifications: "Сертификати",
    contact: "Контакт",
  }),
  hero: {
    badge: "Senior Frontend Engineer",
    eyebrow: "Angular · enterprise апликации со многу податоци",
    title: "Анѓел",
    highlight: "Спасовски",
    description: getProfileHeadline("mk"),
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
    focusLabel: "Практичен фокус",
    focusItems: ["Frontend UI", "Софтверски дизајн", "Одржување производ"],
    facts: [
      { label: "Моментална улога", value: "Software Engineer @ CYBERTEC", icon: BriefcaseBusiness },
      { label: "Локација", value: portfolioData.profile.location.mk, icon: MapPin },
      { label: "Образование", value: "BSc Computer Science, УКИМ (2010-2014)", icon: GraduationCap },
      { label: "Јазици", value: "Англиски (C2), Македонски", icon: Languages },
    ],
  },
  experience: {
    tag: "02 / Искуство",
    title: "Работно искуство",
    subtitle:
      `Frontend работа на долгорочни enterprise производи од ${portfolioData.profile.careerStartYear} година, со период во IT администрација.`,
    currentLabel: "Моментално",
    items: getExperience("mk"),
  },
  skills: {
    tag: "03 / Вештини",
    title: "Технички стек",
    subtitle:
      "Технологии и алатки со кои работам, групирани по област.",
    coreFocusLabel: "Главен фокус",
    groups: getSkills("mk"),
  },
  projects: {
    tag: "04 / Проекти",
    title: "Избрана работа",
    subtitle:
      "Производи во живо и enterprise работа. Приватните производи се прикажани без линк до кодот.",
    visitLabel: "Отвори проект",
    privateLabel: "Приватен производ",
    caseStudyLabels: {
      trigger: "Види case study",
      close: "Затвори ги деталите за проектот",
      context: "Контекст",
      role: "Улога",
      challenge: "Предизвик",
      contribution: "Придонес",
      outcome: "Резултат",
      technologies: "Целосен технолошки стек",
      visit: "Отвори го проектот",
    },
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
    directEmailLabel: "Директна е-пошта",
    emailLabel: "Е-пошта",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },
  footer: "Софтверски инженер од Скопје, Македонија.",
};
