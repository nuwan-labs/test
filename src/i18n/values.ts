// Helpers for translating stored (English) domain values at render time. Safe in client and server components.
import type { Dictionary } from "./dictionaries/en";
import { fmt } from "./config";
import { formatLKR } from "@/lib/data";

export type Values = Dictionary["values"];

/** Strings a vehicle card needs; passed from server components into client components as plain data. */
export type CardText = { values: Values; card: Dictionary["card"]; currency: string };
export const cardText = (t: Dictionary): CardText => ({ values: t.values, card: t.card, currency: t.currency });

/** Look up a translated value, falling back to the stored English value. */
export const tv = (map: Record<string, string>, key: string) => map[key] ?? key;

/** Attribute values like "88% health" keep the number and translate the word. */
export const attrValue = (v: Values, s: string) => {
  const m = s.match(/^(.*) health$/);
  return m ? `${m[1]} ${v.health}` : tv(v.attrVal, s);
};

/** Price with the locale's currency prefix (Rs / රු. / ரூ.). Digits stay Western, as used locally. */
export const money = (currency: string, n: number, compact = false) =>
  formatLKR(n, compact).replace(/^Rs/, currency);

export { fmt };
