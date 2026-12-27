import "dotenv/config";
import "@/styles/globals.css";

import { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";
import { Providers } from "@/services/providers";
import { openSans, outfit } from "@/styles/fonts";

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning={true}
    >
      <body className={`${outfit.variable} ${openSans.variable}`}>
        <NextIntlClientProvider>
          <Providers>{children}</Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  ),
  title: {
    default: "RUNEVA | Business Operations",
    template: "%s | RUNEVA",
  },
  description:
    "A unified business operations workspace for tracking performance, customers, orders, products and team activity.",
  keywords: [
    "business operations dashboard",
    "SaaS admin dashboard",
    "revenue analytics",
    "customer management",
    "order management",
    "product management",
    "team access control",
    "Next.js dashboard",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "VORNEX", url: "https://github.com/VORNEX-01" }],
  creator: "VORNEX",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "RUNEVA",
    title: "RUNEVA | Business Operations Workspace",
    description:
      "One clear workspace for business performance, customers, orders, products and team operations.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RUNEVA business operations dashboard preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RUNEVA | Business Operations Workspace",
    description:
      "One clear workspace for business performance, customers, orders, products and team operations.",
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
