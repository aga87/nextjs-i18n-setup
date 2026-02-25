import { NextRequest, NextResponse } from "next/server";
import { match as matchLocale } from "@formatjs/intl-localematcher";
import Negotiator from "negotiator";
import { i18n } from "./app/i18n";

export function getLocale(headers: NextRequest["headers"]): string {
  // Negotiator expects plain object so we need to transform headers
  const negotiatorHeaders: Record<string, string> = {};
  headers.forEach((value, key) => (negotiatorHeaders[key] = value));

  const locales = [...i18n.locales];

  // Use negotiator and intl-localematcher to get best locale
  const languages = new Negotiator({ headers: negotiatorHeaders }).languages(
    locales
  );

  const locale = matchLocale(languages, locales, i18n.defaultLocale);

  return locale;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  /**
   * Ignore static assets
   * // `/_next/` and `/api/` are ignored by the watcher, but we need to ignore files in `public` manually.
   */
  const IGNORED_PATHS = [
    "/manifest.json",
    "/favicon.ico",
    "/icons/android-chrome-192x192.png",
    "/icons/android-chrome-256x256.png",
    "/icons/favicon-16x16.png",
    "/icons/favicon-32x32.png",
    "/icons/mstile-150x150.png",
    "/icons/safari-pinned-tab.svg",
  ];

  if (IGNORED_PATHS.includes(pathname)) return NextResponse.next();

  /**
   * i18n locale detection and redirection
   */

  // Check if there is any supported locale in the pathname

  const pathnameIsMissingLocale = i18n.locales.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  // Redirect if there is no locale.
  if (pathnameIsMissingLocale) {
    const locale = getLocale(req.headers);
    // e.g. for incoming request to / the new URL will be /en
    return NextResponse.redirect(
      new URL(
        `/${locale}${pathname.startsWith("/") ? "" : "/"}${pathname}`,
        req.url
      )
    );
  }

  return NextResponse.next(); // fallback if no conditions matched
}

// Ensure middleware runs for API routes
export const config = {
  matcher: [
    "/api/:path*",
    // Matcher for i18n + general routing ignoring `/_next/`, `/api/` and `/monitoring` tunnel used by Sentry
    "/((?!api|_next/static|_next/image|favicon.ico|monitoring).*)",
  ],
};
