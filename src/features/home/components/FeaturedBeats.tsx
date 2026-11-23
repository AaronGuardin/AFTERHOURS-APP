import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { LoadingState } from "@/components/ui/LoadingState";
import { useBeats } from "@/features/beats/hooks/use-beats";
import { useTranslation } from "react-i18next";
import { catalogTermKey } from "@/i18n/catalog-term";

export function FeaturedBeats() {
  const { t } = useTranslation();
  const { data, isPending, isError } = useBeats({ sort: "popular", limit: 4 });
  const featuredBeats = data?.beats ?? [];

  return (
    <Section spacing="spacious" aria-labelledby="featured-heading">
      <Container width="wide">
        <div className="mb-7 flex items-end justify-between gap-4 sm:mb-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              {t("home.featuredEyebrow")}
            </p>
            <h2
              id="featured-heading"
              className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {t("home.featuredTitle")}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("home.featuredDescription")}
            </p>
          </div>
          <Button
            asChild
            variant="link"
            className="hidden text-brand-accent sm:inline-flex"
          >
            <Link to="/beats">
              {t("home.exploreAllBeats")} <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {isPending ? (
          <LoadingState label={t("home.loadingFeatured")} />
        ) : isError ? (
          <p className="text-sm text-muted-foreground" role="status">
            {t("home.featuredUnavailable")}
          </p>
        ) : featuredBeats.length === 0 ? (
          <p className="text-sm text-muted-foreground" role="status">
            {t("home.noPublishedBeats")}
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
            {featuredBeats.map((beat, index) => (
              <Link
                key={beat.id}
                to={`/beats/${beat.id}`}
                aria-label={t("home.exploreBeatBy", {
                  title: beat.title,
                  producer: beat.producer,
                })}
                className="group overflow-hidden rounded-2xl border border-border/70 bg-card transition duration-200 hover:-translate-y-1 hover:border-brand-accent/50 hover:shadow-xl hover:shadow-brand-accent/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={beat.artwork}
                    alt=""
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                    loading={index < 2 ? "eager" : "lazy"}
                  />
                  <span className="absolute left-3 top-3 rounded-md border border-white/10 bg-background/80 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-foreground backdrop-blur">
                    {beat.genre}
                  </span>
                </div>
                <div className="p-3 sm:p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold group-hover:text-brand-accent">
                        {beat.title}
                      </h3>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        {beat.producer}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-brand-highlight transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-3 text-xs">
                    <span className="text-muted-foreground">
                      {beat.bpm} {t("formats.bpm")}{" "}
                      <span aria-hidden="true">·</span>{" "}
                      {t(catalogTermKey(beat.key), { defaultValue: beat.key })}
                    </span>
                    <span className="font-semibold text-brand-highlight">
                      ${beat.price}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <Button
          asChild
          variant="outline"
          className="mt-5 w-full rounded-xl sm:hidden"
        >
          <Link to="/beats">{t("home.exploreAllBeats")}</Link>
        </Button>
      </Container>
    </Section>
  );
}
