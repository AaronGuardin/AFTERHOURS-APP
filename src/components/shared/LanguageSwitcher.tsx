import { useTranslation } from "react-i18next";

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  function changeLanguage(language: "en" | "my") {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  }

  return (
    <div>
      <button type="button" onClick={() => changeLanguage("en")}>
        EN
      </button>

      <button type="button" onClick={() => changeLanguage("my")}>
        မြန်မာ
      </button>
    </div>
  );
}
