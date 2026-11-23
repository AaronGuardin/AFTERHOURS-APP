import { ArrowUpRight, AudioLines } from "lucide-react";
import { Link } from "react-router";

import heroBackground from "@/assets/images/heroBackground.png";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

export function ProducerCallout() {
  const { t } = useTranslation();
  return (
    <Section
      id="producers"
      spacing="spacious"
      className="scroll-mt-24 overflow-hidden"
      aria-labelledby="producer-heading"
    >
      <Container width="wide">
        <div className="relative isolate overflow-hidden rounded-3xl border border-brand-accent/20 bg-card">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-cover bg-[70%_center] opacity-35"
            style={{ backgroundImage: `url(${heroBackground})` }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-r from-card via-card/95 to-card/30"
          />
          <div className="max-w-2xl px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="mb-4 inline-flex size-10 items-center justify-center rounded-xl bg-brand-accent/15 text-brand-highlight">
              <AudioLines aria-hidden="true" className="size-5" />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              {t("home.producersEyebrow")}
            </p>
            <h2
              id="producer-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
            >
              {t("home.producerHeadline")}
              <span className="block">{t("home.producerHeadlineAccent")}</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
              {t("home.producerDescription")}
            </p>
            <Button
              asChild
              className="mt-6 rounded-xl bg-gradient-to-r from-brand-accent to-brand-highlight px-5 font-semibold text-white hover:brightness-110"
            >
              <Link to="/sell">
                {t("nav.startSellingBeats")} <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
