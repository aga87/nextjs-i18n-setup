export const i18n = {
  defaultLocale: "en",
  locales: ["en", "nl"] as const,
} as const;

export type Locale = (typeof i18n)["locales"][number];

// Type-guard
export const isLocale = (x: unknown): x is Locale => {
  if (typeof x !== "string") return false;
  return (i18n.locales as readonly string[]).includes(x);
};
