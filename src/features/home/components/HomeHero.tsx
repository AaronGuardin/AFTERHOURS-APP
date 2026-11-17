import { useState, type FormEvent } from "react";
import { ArrowRight, Search } from "lucide-react";
import { useNavigate } from "react-router";

import heroBackground from "@/assets/images/heroBackground.png";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { LocalAudioDemo } from "./LocalAudioDemo";

const popularGenres = ["Trap", "R&B", "Afrobeats", "Melodic"];

export function HomeHero() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const search = query.trim();

    void navigate({
      pathname: "/beats",
      search: search ? `?q=${encodeURIComponent(search)}` : "",
    });
  }

  function searchGenre(genre: string) {
    void navigate({
      pathname: "/beats",
      search: `?q=${encodeURIComponent(genre)}`,
    });
  }

  return (
    <Section
      spacing="none"
      className="relative isolate overflow-hidden border-b border-border/70"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-[62%_center]"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-background via-background/90 to-background/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-background/80 via-transparent to-background/10"
      />

      <Container width="wide">
        <div className="grid min-h-[38rem] w-full items-center gap-10 py-16 md:min-h-[42rem] lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-highlight sm:text-sm">
              Independent sound. Unlimited possibilities.
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
              Your next hit
              <span className="block text-brand-accent">starts here.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg font-medium text-foreground sm:text-xl">
              Find your frequency. Own your sound.
            </p>
            <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
              Explore original beats from independent producers and find the
              sound for what you want to make next.
            </p>

            <form
              role="search"
              aria-label="Search the beat catalog"
              onSubmit={handleSearch}
              className="mt-8 flex max-w-2xl flex-col gap-2 rounded-2xl border border-brand-accent/40 bg-card/80 p-2 shadow-2xl shadow-black/20 backdrop-blur sm:flex-row"
            >
              <label className="relative min-w-0 flex-1">
                <span className="sr-only">
                  Search beats, producers, or moods
                </span>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-brand-accent"
                />
                <Input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Try ‘dark trap’ or a producer name"
                  className="h-12 rounded-xl border-0 bg-transparent pl-11 text-base shadow-none focus-visible:ring-0"
                />
              </label>
              <Button
                type="submit"
                className="h-12 rounded-xl bg-gradient-to-r from-brand-accent to-brand-highlight px-6 font-semibold text-white hover:brightness-110"
              >
                Find my sound
                <ArrowRight aria-hidden="true" />
              </Button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs text-muted-foreground">
                Popular:
              </span>
              {popularGenres.map((genre) => (
                <Button
                  key={genre}
                  type="button"
                  variant="outline"
                  size="sm"
                  className="rounded-lg border-border/80 bg-card/60"
                  onClick={() => searchGenre(genre)}
                >
                  {genre}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex min-h-40 items-end justify-start lg:justify-end">
            <LocalAudioDemo />
          </div>
        </div>
      </Container>
    </Section>
  );
}
