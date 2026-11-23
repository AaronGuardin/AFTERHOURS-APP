import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/button";

import { BeatsList } from "./components/BeatList";
import { BeatFiltersBar } from "./components/BeatFiltersBar";
import { useBeats } from "./hooks/use-beats";
import type { BeatFilters } from "./types/beat-filters.types";
import { defaultBeatFilters } from "./utils/filter-beats";

export function BeatsPage() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [filters, setFilters] = useState<BeatFilters>(defaultBeatFilters);
  const [visibleCount, setVisibleCount] = useState(6);
  const { data, isPending, isError, refetch } = useBeats({
    q: query || undefined,
    genre: filters.genre || undefined,
    mood: filters.mood || undefined,
    key: filters.key || undefined,
    license: filters.license || undefined,
    bpmMin: filters.bpmMin,
    bpmMax: filters.bpmMax,
    priceMin: filters.priceMin,
    priceMax: filters.priceMax,
    sort: filters.sort,
    limit: 100,
  });
  const beats = useMemo(() => data?.beats ?? [], [data?.beats]);

  const filteredBeats = beats;
  const visibleBeats = filteredBeats.slice(0, visibleCount);
  const genres = useMemo(
    () => [...new Set(beats.map((beat) => beat.genre))].sort(),
    [beats],
  );
  const moods = useMemo(
    () => [...new Set(beats.map((beat) => beat.mood))].sort(),
    [beats],
  );
  const keys = useMemo(
    () => [...new Set(beats.map((beat) => beat.key))].sort(),
    [beats],
  );

  const activeFilterCount = [
    filters.genre,
    filters.mood,
    filters.key,
    filters.license,
    filters.bpmMin,
    filters.bpmMax,
    filters.priceMin,
    filters.priceMax,
  ].filter((value) => value !== "" && value !== undefined).length;

  function updateQuery(value: string) {
    setSearchParams(
      (currentParams) => {
        const nextParams = new URLSearchParams(currentParams);
        const trimmedValue = value.trim();

        if (trimmedValue) {
          nextParams.set("q", value);
        } else {
          nextParams.delete("q");
        }

        return nextParams;
      },
      { replace: true },
    );
    setVisibleCount(6);
  }

  function updateFilters(changes: Partial<BeatFilters>) {
    setFilters((currentFilters) => ({ ...currentFilters, ...changes }));
    setVisibleCount(6);
  }

  function resetFilters() {
    updateQuery("");
    setFilters(defaultBeatFilters);
    setVisibleCount(6);
  }

  return (
    <main>
      <section
        className="py-10 sm:py-14 lg:py-20"
        aria-labelledby="beats-heading"
      >
        <Container width="wide">
          <header className="mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-highlight">
              {t("beats.eyebrow")}
            </p>
            <h1
              id="beats-heading"
              className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {t("beats.title")}
            </h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              {t("beats.description")}
            </p>
          </header>

          <BeatFiltersBar
            query={query}
            filters={filters}
            genres={genres}
            moods={moods}
            keys={keys}
            activeFilterCount={activeFilterCount}
            onQueryChange={updateQuery}
            onFiltersChange={updateFilters}
            onReset={resetFilters}
          />

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-border/70">
            <div
              className="flex items-center gap-6"
              role="group"
              aria-label={t("beats.sort")}
            >
              <Button
                type="button"
                variant="ghost"
                className={`relative h-11 rounded-none px-1 text-sm ${filters.sort === "popular" ? "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary" : "text-muted-foreground"}`}
                aria-pressed={filters.sort === "popular"}
                onClick={() => updateFilters({ sort: "popular" })}
              >
                {t("beats.trending")}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className={`relative h-11 rounded-none px-1 text-sm ${filters.sort === "newest" ? "text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary" : "text-muted-foreground"}`}
                aria-pressed={filters.sort === "newest"}
                onClick={() => updateFilters({ sort: "newest" })}
              >
                {t("beats.newArrivals")}
              </Button>
            </div>
            <p
              className="pb-3 text-xs text-muted-foreground"
              aria-live="polite"
            >
              {isPending
                ? t("beats.loading")
                : t("beats.showingCount", {
                    shown: visibleBeats.length,
                    total: filteredBeats.length,
                  })}
            </p>
          </div>

          <div className="mt-2">
            {isError ? (
              <EmptyState
                title={t("beats.loadError")}
                description={t("common.tryAgain")}
                action={
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => void refetch()}
                  >
                    {t("common.tryAgain")}
                  </Button>
                }
              />
            ) : isPending ? (
              <div
                className="grid min-h-48 place-items-center text-sm text-muted-foreground"
                role="status"
              >
                {t("beats.loading")}
              </div>
            ) : visibleBeats.length > 0 ? (
              <BeatsList beats={visibleBeats} />
            ) : (
              <EmptyState
                title={t("beats.noMatches")}
                description={t("beats.noMatchesDescription")}
                action={
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetFilters}
                  >
                    {t("beats.clearSearchFilters")}
                  </Button>
                }
              />
            )}
          </div>

          {!isPending && !isError && visibleCount < filteredBeats.length && (
            <div className="mt-8 flex justify-center">
              <Button
                type="button"
                variant="outline"
                className="min-w-44 rounded-xl"
                onClick={() => setVisibleCount((count) => count + 6)}
              >
                {t("beats.loadMore")}
                <span aria-hidden="true">↓</span>
              </Button>
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}
