import en from "./en";
import fa from "./fa";

const dictionaries = { en, fa };

export type Locale = keyof typeof dictionaries;
export const locales = Object.keys(dictionaries) as Locale[];
export const hasLocale = (l: string): l is Locale => l in dictionaries;
export const getDictionary = (l: Locale) => dictionaries[l];

// English is served at the bare path (proxy.ts rewrites it to /en), Persian under /fa.
export const localePath = (l: Locale, path: string) => (l === "en" ? path : `/fa${path === "/" ? "" : path}`);
