import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

import card1 from "@/assets/images/card1.png";
import card2 from "@/assets/images/card2.png";
import card3 from "@/assets/images/card3.png";
import card4 from "@/assets/images/card4.png";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { mockBeats } from "@/features/beats/data/mock-beats";
import { useTranslation } from "react-i18next";

const genres = [
  { name: "Trap", artwork: card2 },
  { name: "R&B", artwork: card4 },
  { name: "Soul", artwork: card3 },
  { name: "Hip-hop", artwork: card1 },
  { name: "Afrobeats", artwork: card2 },
  { name: "Melodic", artwork: card3 },
];

export function GenreSection() {
  const { t } = useTranslation();
  return (
    <Section
      spacing="spacious"
      className="bg-card/35"
      aria-labelledby="genres-heading"
    >
      <Container width="wide">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
            {t("genres.eyebrow")}
          </p>
          <h2
            id="genres-heading"
            className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            {t("genres.title")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("genres.description")}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-6">
          {genres.map(({ name, artwork }) => {
            const count = mockBeats.filter(
              (beat) => beat.genre === name,
            ).length;

            return (
              <Link
                key={name}
                to={`/beats?q=${encodeURIComponent(name)}`}
                className="group relative isolate flex min-h-40 flex-col justify-end overflow-hidden rounded-2xl border border-border/50 p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:min-h-52"
              >
                <img
                  src={artwork}
                  alt=""
                  className="absolute inset-0 -z-20 size-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/35 to-transparent" />
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold sm:text-xl">{name}</h3>
                    <p className="mt-1 text-xs text-foreground/75">
                      {t("genres.beatsInDemo", { count })}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mb-1 size-4 shrink-0 text-brand-highlight transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
