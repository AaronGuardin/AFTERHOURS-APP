export type Beat = {
  id: number | string;
  title: string;
  producer: string;
  genre: string;
  mood: string;
  bpm: number;
  key: string;
  duration: string;
  price: number;
  artwork: string;
  createdAt: string;
  plays: number;
  licenses: BeatLicense[];
};

export type BeatLicense = "mp3" | "wav" | "trackout";
