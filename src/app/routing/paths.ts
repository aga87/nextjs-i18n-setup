import { type Locale } from "@/app/i18n";

export function getPaths(locale?: Locale) {
  const prefix = locale ? `/${locale}` : "";

  return {
    HOME: `${prefix}`,
    PHOTOGRAPHY: `${prefix}/photography`,
  };
}
