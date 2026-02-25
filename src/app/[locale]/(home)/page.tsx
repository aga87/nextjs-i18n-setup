import { type Metadata } from "next";
import { type Locale, generateLanguagesMetadata } from "@/app/i18n";
import { Heading } from "@/app/components";
import { getDictionary } from "@/app/i18n/getDictionary";
import { BASE_URL } from "@/app/constants";
import { HomePageIntro } from "./components";

type HomePageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata(
  props: Readonly<HomePageProps>
): Promise<Metadata> {
  const params = await props.params;

  const { locale } = params;

  const {
    homePage: { metadata: t },
  } = await getDictionary(locale);

  return {
    title: t.title,
    description: t.desc,
    alternates: {
      canonical: `/${locale}`,
      languages: generateLanguagesMetadata(BASE_URL),
    },
  };
}

export default async function Home({ params }: HomePageProps) {
  const { locale } = await params;
  const {
    homePage: { page: t },
  } = await getDictionary(locale);

  return (
    <>
      <Heading>{t.title}</Heading>
      <HomePageIntro />
    </>
  );
}
