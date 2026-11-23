import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import { Container } from "./Container";

const footerGroups = [
  {
    title: "footer.discover",
    links: [
      { label: "footer.browseBeats", to: "/beats" },
      { label: "nav.producers", to: "/producers" },
      { label: "nav.genres", to: "/genres" },
    ],
  },
  {
    title: "footer.forCreators",
    links: [
      { label: "footer.sellBeats", to: "/sell" },
      { label: "footer.licenseGuide", to: "/pricing" },
    ],
  },
];

export function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-border/70 bg-card/25">
      <Container width="wide" className="py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Link
              to="/"
              className="inline-flex rounded-sm text-lg font-bold tracking-tight text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              AFTERHOURS
              <span
                className="mb-3 ml-1.5 size-1.5 rounded-full bg-brand-highlight"
                aria-hidden="true"
              />
            </Link>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              {t("footer.tagline")}
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={t(group.title)}>
              <h2 className="text-sm font-semibold">{t(group.title)}</h2>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.label}`}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footer.copyright", { year: new Date().getFullYear() })}</p>
          <p>{t("footer.demoLabel")}</p>
        </div>
      </Container>
    </footer>
  );
}
