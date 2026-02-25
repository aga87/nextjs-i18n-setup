import "../globals.css";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { BASE_URL } from "../constants";
import { DictionaryProvider, i18n, type Locale } from "@/app/i18n";
import { getDictionary } from "@/app/i18n/getDictionary";
import { PageLayout } from "@/app/layout-components";

const poppins = Poppins({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap", // prevent "flash of invisible text" (FOIT)
  variable: "--font-poppins", // for use with Tailwind CSS through a CSS variable
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  publisher: "Aga",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    url: BASE_URL,
    type: "website",
  },
};

export async function generateStaticParams(): Promise<{ locale: Locale }[]> {
  return i18n.locales.map((locale) => ({ locale }));
}

type RootLayoutProps = {
  children: React.ReactNode;
  /**
   * TODO: Ideally, params should be typed more strictly, as Promise<{ locale: Locale}>. But since upgrading to Next.js 15.5.0 and the introduction of typed routes feature,
   * the build fails with an error: Type '{ lang: string; }' is not assignable to type '{ lang: "nl"; }, even though the docs use strongly typed params (https://nextjs.org/docs/app/guides/internationalization#static-rendering).
   * Atm, no bug reports have been filed. Let's see what is the behaviour in the future versions.
   */
  params: Promise<{ locale: Locale | string }>;
};

export default async function RootLayout(props: RootLayoutProps) {
  const { children, params } = props;

  const { locale } = await params;
  const dictionary = await getDictionary(locale);

  return (
    <html lang={locale} className={`${poppins.variable}`}>
      {/* Explicit ICO favicon link for maximum compatibility. */}
      <link rel="icon" type="image/x-icon" href="/favicon.ico" />

      <body className={`antialiased`}>
        <DictionaryProvider dictionary={dictionary}>
          <PageLayout>{children}</PageLayout>
        </DictionaryProvider>
      </body>
    </html>
  );
}
