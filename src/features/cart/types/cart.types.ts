import type { BeatLicense } from "@/features/beats/types/beat.types";

export type CartItem = {
  id: string;
  beatId: number | string;
  title: string;
  producer: string;
  artwork: string;
  license: BeatLicense;
  price: number;
};

export type AddBeatResult = "added" | "already-added" | "license-unavailable";
