import type { Metadata, Viewport } from "next";
import { AdminShell } from "@/components/admin-chrome";
import { PwaRegister } from "@/components/pwa";
import { fontVariables } from "@/lib/fonts";
import "../globals.css";

// The staff portal is its own root layout (English only for now; the storefront lives under /[lang]).
export const metadata: Metadata = {
  title: { default: "Staff portal", template: "%s · AutoNest Staff" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#1f55d6", width: "device-width", initialScale: 1 };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en" className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <AdminShell>{children}</AdminShell>
        <PwaRegister offlineText="You're offline — showing saved pages. Enquiries will sync when you reconnect." />
      </body>
    </html>
  );
}
