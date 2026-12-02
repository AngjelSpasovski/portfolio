import { notFound } from "next/navigation";
import DocumentShell from "@/components/layout/document-shell";
import { isLocale, locales } from "@/i18n/content";
export { metadata } from "@/components/layout/document-shell";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DocumentShell locale={locale}>{children}</DocumentShell>;
}
