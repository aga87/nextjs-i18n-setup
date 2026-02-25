import { type Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Home",
    description: "Welcome to the home page of our Next.js i18n setup example.",
    alternates: {
      canonical: `/`,
    },
  };
}

export default async function Home() {
  return (
    <>
      <h1 className="text-4xl font-bold">Home Page</h1>
    </>
  );
}
