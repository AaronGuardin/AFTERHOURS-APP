import { Search, SlidersHorizontal } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import type { BeatFilters, BeatSort } from "../types/beat-filters.types";
import type { BeatLicense } from "../types/beat.types";

type BeatFiltersBarProps = {
  query: string;
  filters: BeatFilters;
  genres: string[];
  moods: string[];
  keys: string[];
  activeFilterCount: number;
  onQueryChange: (query: string) => void;
  onFiltersChange: (changes: Partial<BeatFilters>) => void;
  onReset: () => void;
};

const selectClassName =
  "h-10 min-w-0 rounded-xl border border-border/80 bg-card px-3 text-sm text-foreground outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring";

export function BeatFiltersBar({
  query,
  filters,
  genres,
  moods,
  keys,
  activeFilterCount,
  onQueryChange,
  onFiltersChange,
  onReset,
}: BeatFiltersBarProps) {
  function updateNumber(
    key: "bpmMin" | "bpmMax" | "priceMin" | "priceMax",
    value: string,
  ) {
    onFiltersChange({ [key]: value === "" ? undefined : Number(value) });
  }

  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[minmax(260px,1fr)_160px_160px_auto]">
        <label className="relative block sm:col-span-2 lg:col-span-1">
          <span className="sr-only">
            Search beats, producers, genres, or moods
          </span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search beats, producers, moods..."
            className="h-10 rounded-xl border-border/80 bg-card pl-10"
          />
        </label>

        <label>
          <span className="sr-only">Filter by genre</span>
          <select
            className={`${selectClassName} w-full`}
            value={filters.genre}
            onChange={(event) => onFiltersChange({ genre: event.target.value })}
          >
            <option value="">All genres</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="sr-only">Filter by mood</span>
          <select
            className={`${selectClassName} w-full`}
            value={filters.mood}
            onChange={(event) => onFiltersChange({ mood: event.target.value })}
          >
            <option value="">All moods</option>
            {moods.map((mood) => (
              <option key={mood} value={mood}>
                {mood}
              </option>
            ))}
          </select>
        </label>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full justify-between rounded-xl border-border/80 bg-card sm:col-span-2 lg:col-span-1"
              aria-label={`More filters${activeFilterCount ? `, ${activeFilterCount} active` : ""}`}
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal aria-hidden="true" className="size-4" />
                All filters
              </span>
              {activeFilterCount > 0 && (
                <span className="grid size-5 place-items-center rounded-full bg-primary text-xs text-primary-foreground">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="end"
            className="w-[min(20rem,calc(100vw-2rem))]"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold">Refine your search</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Narrow beats by tempo, key, price, or license.
                </p>
              </div>
              {activeFilterCount > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={onReset}
                >
                  Clear
                </Button>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  BPM range
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <label>
                    <span className="sr-only">Minimum BPM</span>
                    <Input
                      type="number"
                      min="1"
                      max="300"
                      placeholder="Min"
                      value={filters.bpmMin ?? ""}
                      onChange={(event) =>
                        updateNumber("bpmMin", event.target.value)
                      }
                      className="h-10 rounded-xl border-border bg-card"
                    />
                  </label>
                  <label>
                    <span className="sr-only">Maximum BPM</span>
                    <Input
                      type="number"
                      min="1"
                      max="300"
                      placeholder="Max"
                      value={filters.bpmMax ?? ""}
                      onChange={(event) =>
                        updateNumber("bpmMax", event.target.value)
                      }
                      className="h-10 rounded-xl border-border bg-card"
                    />
                  </label>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  Price range (USD)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <label>
                    <span className="sr-only">Minimum price</span>
                    <Input
                      type="number"
                      min="0"
                      placeholder="Min"
                      value={filters.priceMin ?? ""}
                      onChange={(event) =>
                        updateNumber("priceMin", event.target.value)
                      }
                      className="h-10 rounded-xl border-border bg-card"
                    />
                  </label>
                  <label>
                    <span className="sr-only">Maximum price</span>
                    <Input
                      type="number"
                      min="0"
                      placeholder="Max"
                      value={filters.priceMax ?? ""}
                      onChange={(event) =>
                        updateNumber("priceMax", event.target.value)
                      }
                      className="h-10 rounded-xl border-border bg-card"
                    />
                  </label>
                </div>
              </div>

              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted-foreground">
                  Musical key
                </span>
                <select
                  className={`${selectClassName} w-full`}
                  value={filters.key}
                  onChange={(event) =>
                    onFiltersChange({ key: event.target.value })
                  }
                >
                  <option value="">Any key</option>
                  {keys.map((musicalKey) => (
                    <option key={musicalKey} value={musicalKey}>
                      {musicalKey}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted-foreground">
                  License includes
                </span>
                <select
                  className={`${selectClassName} w-full`}
                  value={filters.license}
                  onChange={(event) =>
                    onFiltersChange({
                      license: event.target.value as BeatLicense | "",
                    })
                  }
                >
                  <option value="">Any license</option>
                  <option value="mp3">MP3</option>
                  <option value="wav">WAV</option>
                  <option value="trackout">Trackout</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted-foreground">
                  Sort by
                </span>
                <select
                  className={`${selectClassName} w-full`}
                  value={filters.sort ?? "popular"}
                  onChange={(event) =>
                    onFiltersChange({ sort: event.target.value as BeatSort })
                  }
                >
                  <option value="popular">Most popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
              </label>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
