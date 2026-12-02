"use client";

import { Menu, X } from "lucide-react";
import * as React from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { LANGUAGE_SWITCH_SECTION_KEY, LanguageSwitch } from "@/components/shared/language-switch";
import { Logo } from "@/components/shared/logo";
import { ScrollLink } from "@/components/shared/scroll-link";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import type { Locale, NavItem, UiLabels } from "@/i18n/types";

type HeaderProps = {
  locale: Locale;
  nav: NavItem[];
  ctaLabel: string;
  contactHref: string;
  switchLabel: string;
  ui: UiLabels;
};

export function Header({ locale, nav, ctaLabel, contactHref, switchLabel, ui }: HeaderProps) {
  const [open, setOpen] = React.useState(false);
  const [activeHref, setActiveHref] = React.useState("");
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = React.useRef<HTMLDivElement>(null);
  const labels = ui.navigation;
  const languageSwitch = (
    <LanguageSwitch
      locale={locale}
      activeHref={activeHref}
      label={switchLabel}
      accessibleLabel={ui.languageSwitch}
    />
  );
  const themeToggle = <ThemeToggle labels={ui.theme} />;

  React.useEffect(() => {
    if (!open) return;

    const firstLink = mobileNavigationRef.current?.querySelector<HTMLAnchorElement>("nav a");
    firstLink?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      requestAnimationFrame(() => menuButtonRef.current?.focus());
    };

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  React.useEffect(() => {
    const targetSectionId = sessionStorage.getItem(LANGUAGE_SWITCH_SECTION_KEY);

    if (!targetSectionId) {
      return;
    }

    sessionStorage.removeItem(LANGUAGE_SWITCH_SECTION_KEY);
    requestAnimationFrame(() => {
      document.getElementById(targetSectionId)?.scrollIntoView({ behavior: "auto", block: "start" });
    });
  }, [locale]);

  React.useEffect(() => {
    const sectionIds = nav.map((item) => item.href.replace("#", "")).filter(Boolean);

    if (!sectionIds.length) {
      return;
    }

    const updateActiveSection = () => {
      const scrollMarker = Math.min(window.innerHeight * 0.35, 260);
      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter((section): section is HTMLElement => Boolean(section));

      if (!sections.length) {
        return;
      }

      let currentSection = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= scrollMarker) {
          currentSection = section;
        }
      }
      const documentHeight = document.documentElement.scrollHeight;
      const isAtPageEnd = window.innerHeight + window.scrollY >= documentHeight - 4;
      const activeSection = isAtPageEnd ? sections[sections.length - 1] : currentSection;

      if (activeSection?.id) {
        setActiveHref(`#${activeSection.id}`);
      }
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [nav]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-3xl border border-border/80 bg-background/88 px-3 py-3 shadow-sm backdrop-blur-xl sm:px-5">
        <Logo locale={locale} roleLabel={ui.roleLabel} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label={labels.primary}>
          {nav.map((item) => (
            <ScrollLink
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "location" : undefined}
              className={
                activeHref === item.href
                  ? "rounded-full bg-blue-600 px-3 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-blue-500 xl:px-4"
                  : "rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-4"
              }
            >
              {item.label}
            </ScrollLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {languageSwitch}
          {themeToggle}
          <ScrollLink
            href={contactHref}
            className={buttonVariants({ variant: "brand", className: "h-10 rounded-full px-5" })}
          >
            {ctaLabel}
          </ScrollLink>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          {languageSwitch}
          {themeToggle}
          <Button
            ref={menuButtonRef}
            type="button"
            variant="outline"
            size="icon"
            className="size-10 rounded-full"
            aria-label={open ? labels.close : labels.open}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </div>

      {open ? (
        <div
          ref={mobileNavigationRef}
          id="mobile-navigation"
          className="mx-auto mt-2 max-w-7xl rounded-3xl border border-border bg-background/95 p-3 shadow-lg backdrop-blur-xl lg:hidden"
        >
          <nav className="grid gap-1" aria-label={labels.mobile}>
            {nav.map((item) => (
              <ScrollLink
                key={item.href}
                href={item.href}
                aria-current={activeHref === item.href ? "location" : undefined}
                className={
                  activeHref === item.href
                    ? "rounded-2xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:bg-blue-500"
                    : "rounded-2xl px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </ScrollLink>
            ))}
          </nav>
          <ScrollLink
            href={contactHref}
            className={buttonVariants({ variant: "brand", className: "mt-3 h-11 w-full rounded-2xl px-5" })}
            onClick={() => setOpen(false)}
          >
            {ctaLabel}
          </ScrollLink>
        </div>
      ) : null}
    </header>
  );
}
