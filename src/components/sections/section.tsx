import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { SectionHeading } from "./section-heading";

type SectionProps = {
  id: string;
  tag: string;
  title: string;
  subtitle?: string;
  muted?: boolean;
  children: ReactNode;
};

export function Section({ id, tag, title, subtitle, muted = false, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("px-5 py-20 sm:py-28", muted && "bg-muted/35")}
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading id={headingId} tag={tag} title={title} subtitle={subtitle} />
        {children}
      </div>
    </section>
  );
}
