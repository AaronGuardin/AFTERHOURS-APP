import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { persistLanguage, type Language } from "@/i18n";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const activeLanguage = (i18n.resolvedLanguage ?? i18n.language).split("-")[0];

  function changeLanguage(language: Language) {
    persistLanguage(language);
    void i18n.changeLanguage(language);
  }

  return (
    <div
      className="flex items-center rounded-lg border border-border/70 bg-card/70 p-0.5"
      role="group"
      aria-label={t("preferences.chooseLanguage")}
    >
      <Button
        type="button"
        variant={activeLanguage === "en" ? "secondary" : "ghost"}
        size="sm"
        className="h-7 rounded-md px-2 text-xs"
        aria-pressed={activeLanguage === "en"}
        onClick={() => changeLanguage("en")}
      >
        {t("languages.en")}
      </Button>

      <Button
        type="button"
        variant={activeLanguage === "my" ? "secondary" : "ghost"}
        size="sm"
        className="h-7 rounded-md px-2 text-xs"
        aria-pressed={activeLanguage === "my"}
        onClick={() => changeLanguage("my")}
      >
        {t("languages.my")}
      </Button>
    </div>
  );
}
