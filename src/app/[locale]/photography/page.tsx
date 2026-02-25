import { type Metadata } from "next";
import { type Locale, generateLanguagesMetadata } from "@/app/i18n";
import { Heading, NavLink } from "@/app/components";
import { BASE_URL } from "@/app/constants";

type PhotographyPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata(
  props: Readonly<PhotographyPageProps>
): Promise<Metadata> {
  const params = await props.params;

  const { locale } = params;

  return {
    title: "Photography",
    description: "Description of the photography page",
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

  return (
    <>
      <Heading>Photography</Heading>
      <p>
        This is the photography page. Go back to{" "}
        <NavLink text="home" path={`/${locale}`} />
      </p>
    </>
  );
}
