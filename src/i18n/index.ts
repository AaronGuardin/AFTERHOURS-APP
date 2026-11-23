import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en/translation.json";
import my from "./locales/my/translation.json";

export const supportedLanguages = ["en", "my"] as const;
export type Language = (typeof supportedLanguages)[number];
export const languageStorageKey = "language";

function isLanguage(value: string | null | undefined): value is Language {
  return supportedLanguages.includes(value as Language);
}

function readStoredLanguage(): Language | undefined {
  try {
    const value = globalThis.localStorage?.getItem(languageStorageKey);
    return isLanguage(value) ? value : undefined;
  } catch {
    // Storage may be unavailable in private or restricted browser contexts.
    return undefined;
  }
}

function detectBrowserLanguage(): Language {
  const browserLanguage = globalThis.navigator?.language?.toLowerCase();
  return browserLanguage?.startsWith("my") ? "my" : "en";
}

export function persistLanguage(language: Language): void {
  try {
    globalThis.localStorage?.setItem(languageStorageKey, language);
  } catch {
    // The active language still changes for this session when storage is blocked.
  }
}

function syncDocumentLanguage(language: string): void {
  if (typeof document === "undefined") return;
  document.documentElement.lang = isLanguage(language) ? language : "en";
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    my: { translation: my },
  },
  lng: readStoredLanguage() ?? detectBrowserLanguage(),
  fallbackLng: "en",
  supportedLngs: [...supportedLanguages],
  load: "languageOnly",
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

syncDocumentLanguage(i18n.language);
i18n.on("languageChanged", syncDocumentLanguage);

export default i18n;
