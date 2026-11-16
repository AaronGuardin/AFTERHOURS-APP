export type AudioTrack = Readonly<{
  id: string;
  title: string;
  artist: string;
  audioUrl: string;
  coverUrl?: string;
}>;

export type AudioPlaybackStatus =
  "idle" | "loading" | "ready" | "playing" | "paused" | "ended" | "error";

export type AudioEngineSnapshot = Readonly<{
  source: string | null;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  paused: boolean;
  ended: boolean;
  ready: boolean;
  error: string | null;
}>;

export type AudioEngineListener = (snapshot: AudioEngineSnapshot) => void;
