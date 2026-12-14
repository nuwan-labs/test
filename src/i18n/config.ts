// Locale config shared by the proxy, server components and client components (no server-only imports here).
export const locales = ["en", "si", "ta"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeNames: Record<Locale, { native: string; short: string; english: string }> = {
  en: { native: "English", short: "EN", english: "English" },
  si: { native: "සිංහල", short: "සිං", english: "Sinhala" },
  ta: { native: "தமிழ்", short: "தமி", english: "Tamil" },
};

export const hasLocale = (x: string): x is Locale => (locales as readonly string[]).includes(x);

/** Prefix an app path with the locale: href("si", "/vehicles") → "/si/vehicles". */
export const href = (lang: Locale, path: string) => `/${lang}${path === "/" ? "" : path}`;

/** Replace `{name}` placeholders. */
export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`));
