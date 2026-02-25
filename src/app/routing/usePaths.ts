"use client";

import { useMemo } from "react";
import { useLocale, type Locale } from "@/app/i18n";
import { getPaths } from "@/app/routing/paths";

export function usePaths(overrideLocale?: Locale) {
  const current = useLocale();
  const locale = overrideLocale ?? current;

  const paths = useMemo(() => getPaths(locale), [locale]);

  return paths;
}
