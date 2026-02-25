import { type Metadata } from "next";
import { type Locale, generateLanguagesMetadata } from "@/app/i18n";
import { Heading, NavLink } from "@/app/components";
import { BASE_URL } from "@/app/constants";

type HomePageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata(
  props: Readonly<HomePageProps>
): Promise<Metadata> {
  const params = await props.params;

  const { locale } = params;

  return {
    title: "Home",
    description: "Description of the home page",
    alternates: {
      canonical: `/${locale}`,
      languages: generateLanguagesMetadata(BASE_URL),
    },
  };
}

export default async function Home({ params }: HomePageProps) {
  const { locale } = await params;

  return (
    <>
      <Heading>Home</Heading>
      <p>
        This is the home page. Go to{" "}
        <NavLink text="Photography" path={`/${locale}/photography`} />.
      </p>
    </>
  );
}
