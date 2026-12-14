import type { Metadata } from "next";
import { AdminShell } from "@/components/admin-chrome";

export const metadata: Metadata = {
  title: { default: "Staff portal", template: "%s · AutoNest Staff" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <AdminShell>{children}</AdminShell>;
}
