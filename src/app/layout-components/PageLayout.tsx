"use client";

import { LocaleSwitcher, useLocaleSwitcher } from "@/app/i18n";
import { Wrapper } from "./Wrapper";

/**
 * Abstracting root layout of the page so that we can omit it on the 404 page.
 **/

type PageLayoutProps = {
  children: React.ReactNode;
};

export const PageLayout = ({ children }: PageLayoutProps) => {
  const { localeOptions, currentLocale } = useLocaleSwitcher();

  return (
    <div className="min-h-screen flex flex-col">
      <div className="grow">
        <Wrapper>
          <div className="flex justify-end mt-4">
            <LocaleSwitcher
              localeOptions={localeOptions}
              selectedLocale={currentLocale}
            />
          </div>
          <div className="pb-24 pt-6">{children}</div>
        </Wrapper>
      </div>
    </div>
  );
};
