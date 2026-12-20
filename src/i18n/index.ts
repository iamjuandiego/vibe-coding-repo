import { en } from "./en";
import { es, type Copy } from "./es";

export type { Copy };
export type Locale = "es" | "en";
export const dictionaries: Record<Locale, Copy> = { es, en };

export function tx(locale: Locale, value: { es: string; en: string }): string {
  return value[locale];
}
