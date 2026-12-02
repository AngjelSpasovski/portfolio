import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/app/globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { siteConfig } from "@/config/site";
import { content, type Locale } from "@/i18n/content";
import { assetPath } from "@/lib/asset-path";

const defaultMeta = content.en.meta;

const themeScript = `try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||(t!=="dark"&&matchMedia("(prefers-color-scheme: light)").matches)){document.documentElement.classList.remove("dark")}}catch{}`;

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.baseUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: defaultMeta.description,
  icons: {
    icon: assetPath(siteConfig.paths.favicon),
  },
  openGraph: {
    title: siteConfig.title,
    description: defaultMeta.socialDescription,
    type: "website",
    siteName: `${siteConfig.name} Portfolio`,
    images: [
      {
        url: assetPath(siteConfig.paths.ogImage),
        width: 1200,
        height: 630,
        alt: siteConfig.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: defaultMeta.socialDescription,
    images: [assetPath(siteConfig.paths.ogImage)],
  },
};

export default function DocumentShell({
  children,
  locale = "en",
}: Readonly<{
  children: React.ReactNode;
  locale?: Locale;
}>) {
  return (
    <html
      lang={locale}
      className={`dark ${inter.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* The App Router root layout owns <head>; this lint rule targets the Pages Router. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        {/* Server-rendered inline script: applies the saved or device theme before first paint. */}
        <script id="portfolio-theme" dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
