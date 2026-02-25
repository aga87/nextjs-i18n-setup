"use client";

import { useParams } from "next/navigation";
import { isLocale, i18n } from "./i18n-config";

export const useLocale = () => {
  const { locale } = useParams();

  return isLocale(locale) ? locale : i18n.defaultLocale;
};
