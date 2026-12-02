import { localeConfig, type SiteContent } from "@/i18n/content";
import { CertificationsGrid } from "./certifications-grid";
import { Section } from "./section";

export function Certifications({ content }: { content: SiteContent }) {
  const id = localeConfig[content.locale].sectionIds.certifications;
  const listId = `${id}-list`;

  return (
    <Section
      id={id}
      tag={content.certifications.tag}
      title={content.certifications.title}
      subtitle={content.certifications.subtitle}
    >
      <CertificationsGrid
        listId={listId}
        items={content.certifications.items}
        courseLabel={content.certifications.courseLabel}
        credentialLabel={content.certifications.credentialLabel}
        showAllLabel={content.certifications.showAllLabel}
        showFewerLabel={content.certifications.showFewerLabel}
      />
    </Section>
  );
}
