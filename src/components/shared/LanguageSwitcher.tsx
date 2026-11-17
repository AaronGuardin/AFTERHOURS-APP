import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const activeLanguage = i18n.resolvedLanguage ?? i18n.language;

  function changeLanguage(language: "en" | "my") {
    void i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  }

  return (
    <div
      className="flex items-center rounded-lg border border-border/70 bg-card/70 p-0.5"
      role="group"
      aria-label="Choose language"
    >
      <Button
        type="button"
        variant={activeLanguage === "en" ? "secondary" : "ghost"}
        size="sm"
        className="h-7 rounded-md px-2 text-xs"
        aria-pressed={activeLanguage === "en"}
        onClick={() => changeLanguage("en")}
      >
        EN
      </Button>

      <Button
        type="button"
        variant={activeLanguage === "my" ? "secondary" : "ghost"}
        size="sm"
        className="h-7 rounded-md px-2 text-xs"
        aria-pressed={activeLanguage === "my"}
        onClick={() => changeLanguage("my")}
      >
        မြန်မာ
      </Button>
    </div>
  );
}
