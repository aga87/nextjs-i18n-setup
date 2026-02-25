"use client";

import { renderRichText } from "@/app/i18n";
import { useDictionary } from "@/app/i18n";
import { usePaths } from "@/app/routing";
import { NavLink } from "@/app/components";

export const PhotographyPageIntro = () => {
  const { page: t } = useDictionary("photographyPage");

  const paths = usePaths();
  return (
    <p>
      {renderRichText(t.text, {
        1: <NavLink text={t.link} path={paths.HOME} />,
      })}
    </p>
  );
};
