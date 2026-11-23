import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { BeatsList } from "@/features/beats/components/BeatList";
import { LoadingState } from "@/components/ui/LoadingState";
import { useBeats } from "@/features/beats/hooks/use-beats";
import { useTranslation } from "react-i18next";

export function BeatDiscoveryPreview() {
  const { t } = useTranslation();
  const { data, isPending, isError } = useBeats({ sort: "popular", limit: 6 });
  const trendingBeats = data?.beats ?? [];

  return (
    <Section
      spacing="spacious"
      className="bg-card/35"
      aria-labelledby="discovery-heading"
    >
      <Container width="wide">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              {t("home.discoveryEyebrow")}
            </p>
            <h2
              id="discovery-heading"
              className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {t("home.discoveryTitle")}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("home.discoveryDescription")}
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit rounded-xl">
            <Link to="/beats">
              {t("home.searchFilterBeats")} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        {isPending ? (
          <LoadingState label={t("home.loadingTrending")} className="mt-6" />
        ) : isError ? (
          <p className="mt-6 text-sm text-muted-foreground" role="status">
            {t("home.trendingUnavailable")}
          </p>
        ) : trendingBeats.length === 0 ? (
          <p className="mt-6 text-sm text-muted-foreground" role="status">
            {t("home.noPublishedBeats")}
          </p>
        ) : (
          <div className="mt-6 rounded-2xl border border-border/70 bg-background/50 px-1 sm:px-2">
            <BeatsList beats={trendingBeats} />
          </div>
        )}
      </Container>
    </Section>
  );
}
