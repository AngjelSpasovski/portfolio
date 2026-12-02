import { notFound } from "next/navigation";

import { PortfolioPage } from "@/components/layout/portfolio-page";
import { isLocale } from "@/i18n/content";
import { buildPageMetadata } from "@/i18n/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return buildPageMetadata(locale);
}

export default async function LocalePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PortfolioPage locale={locale} />;
}
