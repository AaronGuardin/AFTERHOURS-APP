import { ArrowLeft, Music2 } from "lucide-react";
import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { catalogTermKey } from "@/i18n/catalog-term";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { AddToCartButton } from "@/features/cart/components/AddToCartButton";

import { useBeat } from "./hooks/use-beat";

export function BeatDetailsPage() {
  const { t } = useTranslation();
  const { beatId } = useParams();
  const { data: beat, isPending, isError, refetch } = useBeat(beatId);

  if (isPending) {
    return (
      <main>
        <Section>
          <Container width="narrow">
            <LoadingState label={t("beatDetails.loading")} />
          </Container>
        </Section>
      </main>
    );
  }

  if (isError) {
    return (
      <main>
        <Section>
          <Container width="narrow">
            <ErrorState
              title={t("beatDetails.loadError")}
              description={t("beatDetails.loadErrorDescription")}
              onRetry={() => void refetch()}
            />
          </Container>
        </Section>
      </main>
    );
  }

  if (!beat) {
    return (
      <main>
        <Section>
          <Container width="narrow">
            <EmptyState
              title={t("beatDetails.notFound")}
              description={t("beatDetails.notFoundDescription")}
              action={
                <Button asChild variant="outline">
                  <Link to="/beats">{t("common.browseBeats")}</Link>
                </Button>
              }
            />
          </Container>
        </Section>
      </main>
    );
  }

  return (
    <main>
      <Section spacing="spacious">
        <Container width="wide">
          <Button asChild variant="ghost" className="mb-6 -ml-3">
            <Link to="/beats">
              <ArrowLeft aria-hidden="true" /> {t("beatDetails.backToBeats")}
            </Link>
          </Button>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.9fr)] lg:gap-12">
            <img
              src={beat.artwork}
              alt={t("beatDetails.artworkAlt", { title: beat.title })}
              className="aspect-square w-full rounded-3xl object-cover"
            />
            <div className="lg:py-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
                {beat.genre} ·{" "}
                {t(catalogTermKey(beat.mood), { defaultValue: beat.mood })}
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                {beat.title}
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                {t("beatDetails.producedBy")} {beat.producer}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  [t("beatDetails.tempo"), `${beat.bpm} ${t("formats.bpm")}`],
                  [
                    t("beatDetails.key"),
                    t(catalogTermKey(beat.key), { defaultValue: beat.key }),
                  ],
                  [t("beatDetails.duration"), beat.duration],
                  [t("beatDetails.mood"), beat.mood],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-border/70 bg-card/60 p-3"
                  >
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="mt-1 font-medium">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-border/70 pt-6">
                <p className="text-2xl font-semibold text-brand-highlight">
                  ${beat.price}
                </p>
                <AddToCartButton beat={beat} />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                {t("beatDetails.demoListing")}
              </p>

              <div className="mt-8 rounded-2xl border border-border/70 bg-card/40 p-4">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Music2
                    aria-hidden="true"
                    className="size-4 text-brand-accent"
                  />
                  {t("beatDetails.previewNote")}
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {t("beatDetails.previewDescription")}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
