import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { mockBeats } from "@/features/beats/data/mock-beats";
import { BeatsList } from "@/features/beats/components/BeatList";

const trendingBeats = [...mockBeats]
  .sort((a, b) => b.plays - a.plays)
  .slice(0, 6);

export function BeatDiscoveryPreview() {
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
              Find your frequency
            </p>
            <h2
              id="discovery-heading"
              className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Discover what moves you.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              A preview of the sounds in our demo catalog.
            </p>
          </div>
          <Button asChild variant="outline" className="w-fit rounded-xl">
            <Link to="/beats">
              Search and filter beats <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="mt-6 rounded-2xl border border-border/70 bg-background/50 px-1 sm:px-2">
          <BeatsList beats={trendingBeats} />
        </div>
      </Container>
    </Section>
  );
}
