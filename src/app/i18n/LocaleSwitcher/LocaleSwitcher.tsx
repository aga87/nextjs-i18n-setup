"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import { classNames } from "@/app/utils";

export type LocaleOption = {
  href: string;
  label: string;
};

type LocaleSwitcherProps = {
  localeOptions: LocaleOption[];
  selectedLocale: string;
};

export const LocaleSwitcher = ({
  localeOptions,
  selectedLocale,
}: LocaleSwitcherProps) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex w-full justify-center gap-x-1.5 bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-200 hover:bg-gray-50 cursor-pointer"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <span className="notranslate">{selectedLocale}</span>
        <ChevronDownIcon aria-hidden="true" className="size-5 text-gray-400" />
      </button>

      {open && (
        <div
          className="absolute right-0 z-10 mt-2 w-20 origin-top-right bg-white shadow-lg outline-1 outline-black/5 rounded-md"
          role="menu"
        >
          <div className="py-1">
            {localeOptions.map((locale) => (
              <Link
                key={locale.href}
                href={locale.href}
                className={classNames(
                  "block px-4 py-2 text-sm notranslate hover:bg-gray-100",
                  locale.label === selectedLocale
                    ? "font-semibold text-blue-500"
                    : "text-gray-700"
                )}
                role="menuitem"
                onClick={() => setOpen(false)}
              >
                {locale.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
