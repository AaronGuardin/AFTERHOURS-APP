import { Link } from "react-router";
import { useTranslation } from "react-i18next";

export function NavbarLogo() {
  const { t } = useTranslation();
  return (
    <Link
      to="/"
      aria-label={t("nav.brandHome", { brand: "AFTERHOURS" })}
      className="group inline-flex shrink-0 items-center gap-1.5 rounded-sm text-lg font-bold tracking-tight text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-xl"
    >
      AFTERHOURS
      <span
        className="mb-3 size-1.5 rounded-full bg-brand-highlight transition-transform group-hover:scale-125"
        aria-hidden="true"
      />
    </Link>
  );
}
