import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

const licenses = [
  { id: "mp3", featured: false },
  { id: "wav", featured: true },
  { id: "trackout", featured: false },
];

export function LicenseOverview() {
  const { t } = useTranslation();
  return (
    <Section
      id="pricing"
      spacing="spacious"
      className="scroll-mt-24"
      aria-labelledby="licenses-heading"
    >
      <Container width="wide">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
            {t("pricing.eyebrow")}
          </p>
          <h2
            id="licenses-heading"
            className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            {t("pricing.title")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            {t("pricing.description")}
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-3 lg:gap-4">
          {licenses.map(({ id, featured }) => (
            <article
              key={id}
              className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${featured ? "border-brand-accent/70 bg-brand-accent/10 shadow-xl shadow-brand-accent/5" : "border-border/70 bg-card/60"}`}
            >
              {featured && (
                <span className="mb-3 w-fit rounded-md bg-brand-accent/20 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-brand-accent">
                  {t("pricing.mostFlexible")}
                </span>
              )}
              <h3 className="text-lg font-semibold">
                {t(`pricing.licenses.${id}.name`)}
              </h3>
              <p className="mt-2 min-h-10 text-sm text-muted-foreground">
                {t(`pricing.licenses.${id}.description`)}
              </p>
              <ul className="mt-5 space-y-3 border-t border-border/70 pt-4">
                {([0, 1] as const).map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm">
                    <Check
                      aria-hidden="true"
                      className="size-4 shrink-0 text-brand-accent"
                    />
                    {t(`pricing.licenses.${id}.includes.${item}`)}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant={featured ? "default" : "outline"}
                className="mt-6 w-full rounded-xl"
              >
                <Link to="/beats">
                  {t("common.exploreBeats")} <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          {t("pricing.disclaimer")}
        </p>
      </Container>
    </Section>
  );
}
