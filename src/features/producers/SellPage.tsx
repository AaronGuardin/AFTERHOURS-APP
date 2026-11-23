import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router";

import heroBackground from "@/assets/images/heroBackground.png";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

const steps = ["step1", "step2", "step3"];

export function SellPage() {
  const { t } = useTranslation();
  return (
    <main>
      <Section
        spacing="none"
        className="relative isolate overflow-hidden border-b border-border/70"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 bg-cover bg-[65%_center] opacity-70"
          style={{ backgroundImage: `url(${heroBackground})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/90 to-background/20"
        />
        <Container width="wide">
          <div className="max-w-3xl py-20 sm:py-28">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              {t("sell.eyebrow")}
            </p>
            <h1 className="mt-4 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">
              {t("sell.title")}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {t("sell.description")}
            </p>
            <Button
              asChild
              className="mt-7 rounded-xl bg-gradient-to-r from-brand-accent to-brand-highlight px-5 font-semibold text-white hover:brightness-110"
            >
              <Link to="/sign-up">
                {t("auth.createAccount")} <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      <Section spacing="spacious">
        <Container width="wide">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
                {t("sell.howItWorks")}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                {t("sell.stepsTitle")}
              </h2>
            </div>
            <ol className="space-y-4">
              {steps.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-4 rounded-2xl border border-border/70 bg-card/50 p-4 sm:p-5"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-accent/15 text-sm font-semibold text-brand-highlight">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-medium">{t(`sell.${step}`)}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Check
                        aria-hidden="true"
                        className="size-3.5 text-brand-highlight"
                      />{" "}
                      {t("sell.demoFlow")}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>
    </main>
  );
}
