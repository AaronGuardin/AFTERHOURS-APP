import type { Beat, BeatLicense } from "../types/beat.types";
import type { BeatFilters, BeatSort } from "../types/beat-filters.types";
import { mockBeats } from "../data/mock-beats";
import { apiClient } from "@/lib/api-client";

type ApiBeat = {
  id: string;
  title: string;
  genre: string;
  mood: string;
  bpm: number;
  musicalKey: string;
  duration: string;
  price: number;
  artworkUrl: string | null;
  previewUrl: string | null;
  plays: number;
  createdAt: string;
  producer: { id: string; name: string };
  licenses: { type: string }[];
};

type BeatsResponse = {
  data: ApiBeat[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

type BeatResponse = { data: ApiBeat };

export type BeatApiParams = Partial<BeatFilters> & {
  q?: string;
  page?: number;
  limit?: number;
  sort?: BeatSort;
};

function mapApiBeat(apiBeat: ApiBeat): Beat {
  const localArtwork = mockBeats.find(
    (beat) =>
      beat.title === apiBeat.title && beat.producer === apiBeat.producer.name,
  )?.artwork;

  return {
    id: apiBeat.id,
    title: apiBeat.title,
    producer: apiBeat.producer.name,
    genre: apiBeat.genre,
    mood: apiBeat.mood,
    bpm: apiBeat.bpm,
    key: apiBeat.musicalKey,
    duration: apiBeat.duration,
    price: apiBeat.price,
    artwork: apiBeat.artworkUrl ?? localArtwork ?? mockBeats[0].artwork,
    createdAt: apiBeat.createdAt,
    plays: apiBeat.plays,
    licenses: apiBeat.licenses
      .map((license) => license.type)
      .filter((type): type is BeatLicense =>
        ["mp3", "wav", "trackout"].includes(type),
      ),
  };
}

export async function fetchBeats(params: BeatApiParams = {}) {
  const { data } = await apiClient.get<BeatsResponse>("/beats", {
    params: {
      ...params,
      page: params.page ?? 1,
      limit: params.limit ?? 100,
    },
  });

  return {
    beats: data.data.map(mapApiBeat),
    pagination: data.pagination,
  };
}

export async function fetchBeat(beatId: string) {
  const { data } = await apiClient.get<BeatResponse>(
    `/beats/${encodeURIComponent(beatId)}`,
  );
  return mapApiBeat(data.data);
}
