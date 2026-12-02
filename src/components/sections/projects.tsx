import Image from "next/image";
import { ArrowUpRight, LockKeyhole } from "lucide-react";

import { Reveal } from "@/components/shared/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getProjectVisuals } from "@/data/project-visuals";
import type { ProjectVisual, ProjectVisualId, ProjectVisualImage } from "@/data/project-visuals";
import type { SiteContent } from "@/i18n/content";
import { localeConfig } from "@/i18n/content";
import { assetPath } from "@/lib/asset-path";
import { SectionHeading } from "./section-heading";
import { ProjectDetails } from "./project-details";

export function Projects({ content }: { content: SiteContent }) {
  const id = localeConfig[content.locale].sectionIds.projects;
  const headingId = `${id}-heading`;
  const visitLabel = content.locale === "mk" ? "Отвори проект" : "Visit project";
  const privateLabel = content.locale === "mk" ? "Приватен производ" : "Private product";

  return (
    <section id={id} aria-labelledby={headingId} className="bg-muted/35 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id={headingId}
          tag={content.projects.tag}
          title={content.projects.title}
          subtitle={content.projects.subtitle}
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {content.projects.items.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 0.06, 0.16)}>
              <Card
                data-project-card
                className="h-full overflow-hidden rounded-3xl border-border/80 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <CardContent className="flex h-full flex-col p-0">
                  <ProjectPreview
                    locale={content.locale}
                    visualId={project.visualId ?? (project.href ? "dbstore" : "opera-mes")}
                  />
                  <div className="flex h-full flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-4">
                      <Badge variant="outline" className="rounded-full">
                        {project.categoryLabel}
                      </Badge>
                      <p className="shrink-0 text-right text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        {project.period}
                      </p>
                    </div>

                    <div className="mt-5 lg:min-h-[5.25rem]" data-project-heading>
                      <h3 className="text-2xl font-black leading-tight tracking-tight">{project.title}</h3>
                      <p className="mt-2 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                        {project.company}
                      </p>
                    </div>

                    <p
                      className="mt-4 flex-1 text-pretty leading-7 text-muted-foreground"
                      data-project-summary
                    >
                      {project.description}
                    </p>
                    <div className="mt-6 flex content-start flex-wrap gap-2 lg:min-h-16" data-project-stack>
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-background px-3 py-1.5 text-xs font-bold text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3" data-project-actions>
                      <ProjectDetails locale={content.locale} project={project} />
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background dark:bg-blue-500 dark:text-white dark:hover:bg-blue-400"
                        >
                          {visitLabel}
                          <ArrowUpRight className="ml-2 size-4" />
                        </a>
                      ) : (
                        <Button variant="outline" className="rounded-full" disabled>
                          <LockKeyhole className="mr-2 size-4" />
                          {privateLabel}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}

function ProjectPreview({
  locale,
  visualId,
}: {
  locale: SiteContent["locale"];
  visualId: ProjectVisualId;
}) {
  const visuals = getProjectVisuals(locale);

  return <ProjectVisualPreview visual={visuals[visualId]} />;
}

function ProjectVisualPreview({ visual }: { visual: ProjectVisual }) {
  const shellTone =
    visual.tone === "cyan"
      ? "from-white via-cyan-50 to-slate-100 shadow-cyan-200/40 dark:from-zinc-950 dark:via-cyan-950/70 dark:to-zinc-950 dark:shadow-cyan-950/30"
      : "from-white via-blue-50 to-slate-100 shadow-blue-200/40 dark:from-slate-950 dark:via-blue-950 dark:to-zinc-950 dark:shadow-blue-950/30";

  return (
    <div
      className={`m-3 mb-0 rounded-2xl border border-slate-200 bg-gradient-to-br ${shellTone} p-3 text-slate-950 dark:border-white/10 dark:text-white sm:m-4 sm:mb-0 sm:rounded-3xl sm:p-4`}
      data-project-preview
    >
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-xl dark:border-white/10 dark:bg-white/[0.06] dark:shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 gap-3 px-3 py-2.5 dark:border-white/10 sm:px-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden gap-1.5 sm:flex">
              <span className="size-2.5 rounded-full bg-red-300" />
              <span className="size-2.5 rounded-full bg-amber-300" />
              <span className="size-2.5 rounded-full bg-emerald-300" />
            </div>
            <ProjectLogo logo={visual.logo} />
          </div>
          <span className="min-w-0 max-w-[68%] truncate rounded-full bg-slate-100 px-3 py-1 text-[10px] font-bold text-slate-500 dark:bg-white/10 dark:text-white/60 sm:text-xs">
            {visual.chromeLabel}
          </span>
        </div>
        <div className="grid gap-2 p-2 sm:gap-3 sm:p-3">
          <PreviewImage image={visual.main} large />
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {visual.thumbnails.map((image) => (
              <PreviewImage key={image.src} image={image} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectLogo({ logo }: { logo: ProjectVisual["logo"] }) {
  const className = "h-6 w-auto max-w-28 shrink-0 object-contain sm:h-7";

  return (
    <>
      <Image
        src={assetPath(logo.src)}
        alt={logo.alt}
        width={500}
        height={400}
        className={`${className} ${logo.darkSrc ? "dark:hidden" : ""}`}
      />
      {logo.darkSrc ? (
        <Image
          src={assetPath(logo.darkSrc)}
          alt=""
          aria-hidden="true"
          width={500}
          height={400}
          className={`${className} hidden dark:block`}
        />
      ) : null}
    </>
  );
}

function PreviewImage({ image, large = false }: { image: ProjectVisualImage; large?: boolean }) {
  const frameClass = large
    ? "relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 bg-black dark:border-white/10"
    : "relative aspect-[16/8] overflow-hidden rounded-lg border border-slate-200 bg-black dark:border-white/10";
  const imageClass = "h-full w-full";
  const privateClass = large ? "scale-105 opacity-80 blur-[5px]" : "scale-110 opacity-80 blur-[3px]";
  const labelClass = large
    ? "absolute bottom-3 left-3 rounded-full bg-black/55 px-3 py-1 text-xs font-bold text-white/75 backdrop-blur"
    : "absolute bottom-2 left-2 rounded-full bg-black/55 px-2 py-1 text-[10px] font-bold text-white/75 backdrop-blur";

  return (
    <div className={frameClass}>
      <Image
        src={assetPath(image.src)}
        alt={image.alt}
        width={large ? 1400 : 700}
        height={large ? 700 : 360}
        className={`${imageClass} object-cover object-top ${image.private ? privateClass : ""}`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent via-30% to-transparent" />
      <p className={labelClass}>{image.label}</p>
    </div>
  );
}
