"use client";

import React from "react";
import type { Dictionary } from "./getDictionary";

const DictionaryContext = React.createContext<Dictionary | null>(null);

export const DictionaryProvider = ({
  dictionary,
  children,
}: {
  dictionary: Dictionary;
  children: React.ReactNode;
}) => {
  return (
    <DictionaryContext.Provider value={dictionary}>
      {children}
    </DictionaryContext.Provider>
  );
};

export function useDictionary<T extends keyof Dictionary>(
  key: T
): Dictionary[T] {
  const dictionary = React.useContext(DictionaryContext);
  if (dictionary === null) {
    throw new Error(
      "useDictionary hook must be used within DictionaryProvider"
    );
  }

  return dictionary[key];
}
