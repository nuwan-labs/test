import type { Metadata, Viewport } from "next";
import { PwaRegister } from "@/components/pwa";
import { MobileTabBar, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { fontVariables } from "@/lib/fonts";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/server";
import "../globals.css";

// Pre-render every page for every locale (required for the root param with Cache Components).
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return {
    title: { default: t.meta.title, template: "%s · AutoNest" },
    description: t.meta.description,
    applicationName: "AutoNest",
    appleWebApp: { capable: true, title: "AutoNest", statusBarStyle: "default" },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#1f55d6",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function SiteRootLayout({ children }: LayoutProps<"/[lang]">) {
  const { lang, t } = await getDictionary();
  return (
    <html lang={lang} className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <SiteHeader lang={lang} t={t.nav} />
        <main className="flex-1 pb-20 md:pb-0">{children}</main>
        <SiteFooter lang={lang} t={t.footer} categories={t.values.category} />
        <MobileTabBar lang={lang} t={t.nav} />
        <PwaRegister offlineText={t.offline.banner} />
      </body>
    </html>
  );
}
