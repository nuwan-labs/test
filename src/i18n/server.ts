import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import en from "./dictionaries/en";
import si from "./dictionaries/si";
import ta from "./dictionaries/ta";

const dictionaries = { en, si, ta } as const;

/** Current locale from the `[lang]` root segment. Unknown locales render the not-found page. */
export async function getLocale(): Promise<Locale> {
  const l = await lang();
  if (!l || !hasLocale(l)) notFound();
  return l;
}

/** Dictionary for the current request's locale. */
export async function getDictionary() {
  const l = await getLocale();
  return { lang: l, t: dictionaries[l] };
}
