import type { BeatLicense } from "./beat.types";

export type BeatSort = "newest" | "price-asc" | "price-desc" | "popular";

export type BeatFilters = {
  genre: string;
  mood: string;
  bpmMin?: number;
  bpmMax?: number;
  key: string;
  priceMin?: number;
  priceMax?: number;
  license: BeatLicense | "";
  sort?: BeatSort;
};
