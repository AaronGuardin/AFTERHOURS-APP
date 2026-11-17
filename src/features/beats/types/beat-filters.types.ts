export type BeatSort = "newest" | "price-asc" | "price-desc" | "popular";

export type BeatFilters = {
  q?: string;
  genre?: string;
  mood?: string;
  bpmMin?: number;
  bpmMax?: number;
  priceMin?: number;
  priceMax?: number;
  license?: string;
  sort?: BeatSort;
};
