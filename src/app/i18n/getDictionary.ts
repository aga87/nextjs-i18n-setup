import "server-only";
import { i18n, isLocale } from "./i18n-config";

const dictionaries = {
  en: () => import("./dictionaries/en.json").then((module) => module.default),
  nl: () => import("./dictionaries/nl.json").then((module) => module.default),
};

export const getDictionary = async (locale: string) => {
  // Unknown locale - fallback to default
  if (!isLocale(locale)) return dictionaries[i18n.defaultLocale]();

  return dictionaries[locale]();
};

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
