import type { Metadata } from "next";
import { LoginForm } from "./login-form";
import { getDictionary } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getDictionary();
  return { title: t.login.metaTitle };
}

export default async function LoginPage() {
  const { lang, t } = await getDictionary();
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <LoginForm lang={lang} t={t.login} />
    </div>
  );
}
