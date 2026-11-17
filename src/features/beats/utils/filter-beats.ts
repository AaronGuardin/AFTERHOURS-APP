import type { BeatFilters, BeatSort } from "../types/beat-filters.types";
import type { Beat } from "../types/beat.types";

export const defaultBeatFilters: BeatFilters = {
  genre: "",
  mood: "",
  key: "",
  license: "",
  sort: "popular",
};

export function filterBeats(
  beats: Beat[],
  query: string,
  filters: BeatFilters,
) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  const filteredBeats = beats.filter((beat) => {
    const searchableText = [
      beat.title,
      beat.producer,
      beat.genre,
      beat.mood,
      beat.key,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return (
      (!normalizedQuery || searchableText.includes(normalizedQuery)) &&
      (!filters.genre || beat.genre === filters.genre) &&
      (!filters.mood || beat.mood === filters.mood) &&
      (!filters.key || beat.key === filters.key) &&
      (filters.bpmMin === undefined || beat.bpm >= filters.bpmMin) &&
      (filters.bpmMax === undefined || beat.bpm <= filters.bpmMax) &&
      (filters.priceMin === undefined || beat.price >= filters.priceMin) &&
      (filters.priceMax === undefined || beat.price <= filters.priceMax) &&
      (!filters.license || beat.licenses.includes(filters.license))
    );
  });

  const sort = filters.sort ?? "popular";
  return [...filteredBeats].sort(sortComparators[sort]);
}

const sortComparators: Record<BeatSort, (a: Beat, b: Beat) => number> = {
  popular: (a, b) => b.plays - a.plays,
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};
