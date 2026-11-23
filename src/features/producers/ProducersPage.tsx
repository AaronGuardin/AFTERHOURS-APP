import { ArrowRight, AudioLines } from "lucide-react";
import { Link } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { mockBeats } from "@/features/beats/data/mock-beats";
import { useTranslation } from "react-i18next";

const producers = Array.from(
  mockBeats.reduce((map, beat) => {
    const producer = map.get(beat.producer) ?? {
      name: beat.producer,
      artwork: beat.artwork,
      beats: 0,
      genres: new Set<string>(),
    };
    producer.beats += 1;
    producer.genres.add(beat.genre);
    map.set(beat.producer, producer);
    return map;
  }, new Map<string, { name: string; artwork: string; beats: number; genres: Set<string> }>()),
).map(([, producer]) => producer);

export function ProducersPage() {
  const { t } = useTranslation();
  return (
    <main>
      <Section spacing="spacious" aria-labelledby="producers-heading">
        <Container width="wide">
          <header className="mb-9 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              {t("producers.eyebrow")}
            </p>
            <h1
              id="producers-heading"
              className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"
            >
              {t("producers.title")}
            </h1>
            <p className="mt-3 text-muted-foreground">
              {t("producers.description")}
            </p>
          </header>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {producers.map((producer) => (
              <article
                key={producer.name}
                className="overflow-hidden rounded-2xl border border-border/70 bg-card"
              >
                <img
                  src={producer.artwork}
                  alt=""
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <div className="flex items-center gap-2">
                    <span className="grid size-8 place-items-center rounded-full bg-brand-accent/15 text-brand-highlight">
                      <AudioLines aria-hidden="true" className="size-4" />
                    </span>
                    <h2 className="font-semibold">{producer.name}</h2>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {t("producers.beatCount", { count: producer.beats })} ·{" "}
                    {Array.from(producer.genres).join(", ")}
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="mt-4 w-full rounded-xl"
                  >
                    <Link to={`/beats?q=${encodeURIComponent(producer.name)}`}>
                      {t("common.browseBeats")}{" "}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            {t("producers.disclaimer")}
          </p>
        </Container>
      </Section>
    </main>
  );
}
