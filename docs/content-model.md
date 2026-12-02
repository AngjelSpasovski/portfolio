# Content Model

## Goal

Content should be entered once, localized in one record, validated at build time, and reusable by the website, CV generator, and a possible future editor.

## Target Project Entity

```ts
type LocalizedText = {
  en: string;
  mk: string;
};

type PortfolioExperience = {
  id: string;
  role: LocalizedText;
  company: string;
  current: boolean;
  employmentType?: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  tags: string[];
};

type PortfolioProject = {
  id: string;
  status: "draft" | "published" | "archived";
  visibility: "public" | "private";
  category: "product" | "enterprise" | "client" | "learning" | "project-hub";
  current: boolean;
  featured: boolean;
  sortOrder: number;
  title: string;
  type: LocalizedText;
  period: LocalizedText;
  company: LocalizedText;
  summary: LocalizedText;
  caseStudy: {
    context: LocalizedText;
    role: LocalizedText;
    challenge: LocalizedText;
    contribution: LocalizedText;
    outcome: LocalizedText;
  };
  technologies: string[];
  featuredTechnologies: string[];
  cvTechnologies?: string[];
  links?: {
    live?: string;
    repository?: string;
  };
  visualId: string;
};
```

## Target Visual Entity

```ts
type ProjectVisual = {
  id: string;
  projectId: string;
  chromeLabel: string;
  logo: ProjectAsset;
  main: ProjectVisualImage;
  thumbnails: ProjectVisualImage[];
  tone: "blue" | "cyan" | "indigo";
};

type ProjectVisualImage = {
  asset: ProjectAsset;
  label: LocalizedText;
  private: boolean;
};

type ProjectAsset = {
  src: string;
  alt: LocalizedText;
};
```

```ts
type PortfolioCertification = {
  id: string;
  title: string;
  issuer: string;
  issuedYear: number;
  date: LocalizedText;
  courseUrl?: string;
  credentialUrl?: string;
};
```

## Validation Rules

- IDs use lowercase letters, numbers, and hyphens.
- Every visible localized value has both `en` and `mk` text.
- Public projects have a valid absolute live or repository URL.
- Private projects have no repository or internal product URL.
- `visualId` is required and references a known visual configuration.
- Images have localized alt text.
- Sensitive images use curated or synthetic data; blur alone is not treated as a privacy guarantee.
- Technology labels use one canonical spelling and have no duplicates.
- Featured technologies are a subset of the full technology list.
- Certification course and credential links use absolute HTTP(S) URLs.
- Certifications are sorted by canonical `issuedYear`, newest first; the first five form the compact grid and the section toggle exposes the remaining inventory.
- Current projects are sorted before completed projects; `sortOrder` controls order within each group.
- Every published project has all five localized case-study fields.
- Featured technology lists contain five to seven entries.
- Periods describe the same dates in both languages.
- Statistics that can be derived from canonical records are not stored manually.
- Company statistics are derived from unique Work History company names.
- The complete certification inventory stays canonical; the website initially shows the five newest records.

## Presentation Rules

- Project cards show five to seven technologies at most.
- Full technology lists and case-study content belong in a details view.
- Designed CV project cards reuse the featured technology list; `cvTechnologies` provides the expanded ATS keyword list when needed.
- The localized profile summary is shared by the About section and both CV variants.
- Ownership language must accurately describe personal, client, and team work.
- The portfolio itself is presented as a public product with real screenshots and a documented delivery workflow.
- Learning projects are grouped under Project Hub and do not compete visually with flagship work.

## Current Mapping

- canonical domain data: `src/data/portfolio-data.json`
- data types and validation: `src/data/portfolio-data.ts`
- localized UI copy: `src/i18n/en.ts`, `src/i18n/mk.ts` (combined in `src/i18n/content.ts`)
- locale routes and section IDs: `src/i18n/locale-config.ts`
- data-to-UI mapping: `src/i18n/selectors.ts`
- page metadata: `src/i18n/metadata.ts`
- rendered UI contract: `src/i18n/types.ts`
- visual preview data: `src/data/project-visuals.ts`
- shared public values: `src/config/site.ts`
- CV consumer: `scripts/generate-cv-pdf.py`

Do not build a browser admin before the canonical model and validation are stable. A future editor should consume this contract rather than define a second one.
