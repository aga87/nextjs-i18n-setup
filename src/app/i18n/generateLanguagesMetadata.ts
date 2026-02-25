import { i18n } from "./i18n-config";
import { BASE_URL } from "@/app/constants";

export const generateLanguagesMetadata = (
  baseURL: string = BASE_URL,
  urlPath = "",
  locales = i18n.locales
): Record<string, string> => {
  // Remove leading slash from urlPath if present
  const normalizedPath = urlPath.startsWith("/") ? urlPath.slice(1) : urlPath;

  const metadata: Record<string, string> = {};

  locales.forEach((locale) => {
    metadata[locale] = `${baseURL}/${locale}/${normalizedPath}`;
  });

  return metadata;
};
