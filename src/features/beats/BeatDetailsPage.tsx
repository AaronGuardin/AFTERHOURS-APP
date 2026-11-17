import { ArrowLeft, Music2 } from "lucide-react";
import { Link, useParams } from "react-router";

import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/EmptyState";
import { AddToCartButton } from "@/features/cart/components/AddToCartButton";

import { mockBeats } from "./data/mock-beats";

export function BeatDetailsPage() {
  const { beatId } = useParams();
  const beat = mockBeats.find((item) => item.id === Number(beatId));

  if (!beat) {
    return (
      <main>
        <Section>
          <Container width="narrow">
            <EmptyState
              title="Beat not found"
              description="This beat is not in the current demo catalog."
              action={
                <Button asChild variant="outline">
                  <Link to="/beats">Browse beats</Link>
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
              <ArrowLeft aria-hidden="true" /> Back to beats
            </Link>
          </Button>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.9fr)] lg:gap-12">
            <img
              src={beat.artwork}
              alt={`Artwork for ${beat.title}`}
              className="aspect-square w-full rounded-3xl object-cover"
            />
            <div className="lg:py-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
                {beat.genre} · {beat.mood}
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                {beat.title}
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                Produced by {beat.producer}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  ["Tempo", `${beat.bpm} BPM`],
                  ["Key", beat.key],
                  ["Duration", beat.duration],
                  ["Mood", beat.mood],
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
                Demo listing. MP3 lease availability and terms are illustrative.
              </p>

              <div className="mt-8 rounded-2xl border border-border/70 bg-card/40 p-4">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Music2
                    aria-hidden="true"
                    className="size-4 text-brand-accent"
                  />
                  Preview note
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  This sample listing does not have its own audio preview file
                  yet.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
