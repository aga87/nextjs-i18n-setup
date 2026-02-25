"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  i18n,
  useLocale,
  isLocale,
  type Locale,
  type LocaleOption,
} from "@/app/i18n";

export const useLocaleSwitcher = () => {
  const pathName = usePathname();
  const searchParams = useSearchParams();

  const currentLocale = useLocale();

  const redirectedPathName = useCallback(
    (locale: Locale) => {
      if (!pathName) return `/${locale}`;

      const segments = pathName.split("/");
      // Replace the locale segment (usually second segment: /en/...)
      if (segments.length >= 2 && segments[1]) {
        // Verify the current segment is a valid locale before replacing
        const currentSegment = segments[1];
        if (isLocale(currentSegment)) {
          segments[1] = locale;
        } else {
          // If no locale in path, insert it
          segments.splice(1, 0, locale);
        }
      } else {
        // Handle edge case for root or malformed paths
        return `/${locale}`;
      }
      const newPath = segments.join("/");

      const query = searchParams.toString(); // preserves query string

      return query ? `${newPath}?${query}` : newPath;
    },
    [pathName, searchParams]
  );

  const localeOptions: LocaleOption[] = useMemo(
    () =>
      i18n.locales.map((locale) => ({
        href: redirectedPathName(locale),
        label: locale.toUpperCase(),
      })),
    [redirectedPathName]
  );

  return {
    localeOptions,
    currentLocale: currentLocale.toUpperCase(),
  };
};
