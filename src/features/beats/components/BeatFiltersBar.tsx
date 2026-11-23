import { Search, SlidersHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import type { BeatFilters, BeatSort } from "../types/beat-filters.types";
import type { BeatLicense } from "../types/beat.types";
import { catalogTermKey } from "@/i18n/catalog-term";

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
  const { t } = useTranslation();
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
          <span className="sr-only">{t("common.searchDescription")}</span>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder={t("common.searchPlaceholder")}
            className="h-10 rounded-xl border-border/80 bg-card pl-10"
          />
        </label>

        <label>
          <span className="sr-only">{t("filters.filterByGenre")}</span>
          <select
            className={`${selectClassName} w-full`}
            value={filters.genre}
            onChange={(event) => onFiltersChange({ genre: event.target.value })}
          >
            <option value="">{t("filters.allGenres")}</option>
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className="sr-only">{t("filters.filterByMood")}</span>
          <select
            className={`${selectClassName} w-full`}
            value={filters.mood}
            onChange={(event) => onFiltersChange({ mood: event.target.value })}
          >
            <option value="">{t("filters.allMoods")}</option>
            {moods.map((mood) => (
              <option key={mood} value={mood}>
                {t(catalogTermKey(mood), { defaultValue: mood })}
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
              aria-label={t("filters.moreFilters", {
                count: activeFilterCount,
              })}
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal aria-hidden="true" className="size-4" />
                {t("filters.allFilters")}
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
                <h2 className="text-sm font-semibold">
                  {t("filters.refineSearch")}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {t("filters.refineDescription")}
                </p>
              </div>
              {activeFilterCount > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={onReset}
                >
                  {t("common.clear")}
                </Button>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  {t("filters.bpmRange")}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <label>
                    <span className="sr-only">{t("filters.minimumBpm")}</span>
                    <Input
                      type="number"
                      min="1"
                      max="300"
                      placeholder={t("filters.minimum")}
                      value={filters.bpmMin ?? ""}
                      onChange={(event) =>
                        updateNumber("bpmMin", event.target.value)
                      }
                      className="h-10 rounded-xl border-border bg-card"
                    />
                  </label>
                  <label>
                    <span className="sr-only">{t("filters.maximumBpm")}</span>
                    <Input
                      type="number"
                      min="1"
                      max="300"
                      placeholder={t("filters.maximum")}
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
                  {t("filters.priceRange")}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <label>
                    <span className="sr-only">{t("filters.minimumPrice")}</span>
                    <Input
                      type="number"
                      min="0"
                      placeholder={t("filters.minimum")}
                      value={filters.priceMin ?? ""}
                      onChange={(event) =>
                        updateNumber("priceMin", event.target.value)
                      }
                      className="h-10 rounded-xl border-border bg-card"
                    />
                  </label>
                  <label>
                    <span className="sr-only">{t("filters.maximumPrice")}</span>
                    <Input
                      type="number"
                      min="0"
                      placeholder={t("filters.maximum")}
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
                  {t("filters.musicalKey")}
                </span>
                <select
                  className={`${selectClassName} w-full`}
                  value={filters.key}
                  onChange={(event) =>
                    onFiltersChange({ key: event.target.value })
                  }
                >
                  <option value="">{t("filters.anyKey")}</option>
                  {keys.map((musicalKey) => (
                    <option key={musicalKey} value={musicalKey}>
                      {t(catalogTermKey(musicalKey), {
                        defaultValue: musicalKey,
                      })}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted-foreground">
                  {t("filters.licenseIncludes")}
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
                  <option value="">{t("filters.anyLicense")}</option>
                  <option value="mp3">{t("formats.mp3")}</option>
                  <option value="wav">{t("formats.wav")}</option>
                  <option value="trackout">{t("filters.trackout")}</option>
                </select>
              </label>

              <label className="block">
                <span className="mb-2 block text-xs font-medium text-muted-foreground">
                  {t("filters.sortBy")}
                </span>
                <select
                  className={`${selectClassName} w-full`}
                  value={filters.sort ?? "popular"}
                  onChange={(event) =>
                    onFiltersChange({ sort: event.target.value as BeatSort })
                  }
                >
                  <option value="popular">{t("filters.mostPopular")}</option>
                  <option value="newest">{t("filters.newest")}</option>
                  <option value="price-asc">{t("filters.priceLowHigh")}</option>
                  <option value="price-desc">
                    {t("filters.priceHighLow")}
                  </option>
                </select>
              </label>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
