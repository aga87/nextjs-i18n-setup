import { type Metadata } from "next";
import { type Locale, generateLanguagesMetadata } from "@/app/i18n";
import { Heading } from "@/app/components";
import { getDictionary } from "@/app/i18n/getDictionary";
import { BASE_URL } from "@/app/constants";
import { PhotographyPageIntro } from "./components";

type PhotographyPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata(
  props: Readonly<PhotographyPageProps>
): Promise<Metadata> {
  const params = await props.params;

  const { locale } = params;

  const {
    photographyPage: { metadata: t },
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

export default async function PhotographyPage({
  params,
}: PhotographyPageProps) {
  const { locale } = await params;
  const {
    photographyPage: { page: t },
  } = await getDictionary(locale);

  return (
    <>
      <Heading>{t.title}</Heading>
      <PhotographyPageIntro />
    </>
  );
}
