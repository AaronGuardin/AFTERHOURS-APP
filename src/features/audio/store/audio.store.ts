import { create } from "zustand";

import { AudioEngine } from "../engine/audio-engine";
import type {
  AudioEngineSnapshot,
  AudioPlaybackStatus,
  AudioTrack,
} from "../types/audio.types";

const INITIAL_AUDIO_SNAPSHOT: AudioEngineSnapshot = Object.freeze({
  source: null,
  currentTime: 0,
  duration: 0,
  volume: 1,
  muted: false,
  paused: true,
  ended: false,
  ready: false,
  error: null,
});

function getPlaybackStatus(
  snapshot: AudioEngineSnapshot,
  activeTrack: AudioTrack | null,
  playbackError: string | null,
): AudioPlaybackStatus {
  if (!activeTrack) return "idle";
  if (playbackError || snapshot.error) return "error";
  if (snapshot.ended) return "ended";
  if (!snapshot.paused) return "playing";
  if (!snapshot.ready) return "loading";
  return "paused";
}

type AudioStore = {
  activeTrack: AudioTrack | null;
  snapshot: AudioEngineSnapshot;
  status: AudioPlaybackStatus;
  playbackError: string | null;
  loadTrack: (track: AudioTrack) => void;
  play: () => Promise<void>;
  togglePlayback: () => Promise<void>;
  pause: () => void;
  seekTo: (seconds: number) => void;
  setVolume: (volume: number) => void;
  setMuted: (muted: boolean) => void;
  toggleMuted: () => void;
  clearTrack: () => void;
};

export const useAudioStore = create<AudioStore>((set, get) => {
  let engine: AudioEngine | null = null;
  let unsubscribeFromEngine: (() => void) | null = null;
  let playRequestId = 0;

  function updateSnapshot(snapshot: AudioEngineSnapshot): void {
    set((state) => ({
      snapshot,
      status: getPlaybackStatus(
        snapshot,
        state.activeTrack,
        state.playbackError,
      ),
    }));
  }

  function getEngine(): AudioEngine {
    if (!engine) {
      engine = new AudioEngine();
      unsubscribeFromEngine = engine.subscribe(updateSnapshot);
      updateSnapshot(engine.getSnapshot());
    }

    return engine;
  }

  async function play(): Promise<void> {
    const currentTrack = get().activeTrack;
    if (!currentTrack) return;

    const requestId = ++playRequestId;
    set({ playbackError: null, status: "loading" });

    try {
      await getEngine().play();
    } catch (error) {
      // A track change or pause can reject an in-flight play request intentionally.
      if (requestId !== playRequestId) return;

      const message =
        error instanceof Error ? error.message : "Audio playback failed";
      set((state) => ({
        playbackError: message,
        status: getPlaybackStatus(state.snapshot, state.activeTrack, message),
      }));
    }
  }

  return {
    activeTrack: null,
    snapshot: INITIAL_AUDIO_SNAPSHOT,
    status: "idle",
    playbackError: null,

    loadTrack: (track) => {
      if (!track.audioUrl.trim()) {
        throw new TypeError("Track preview URL must be a non-empty URL");
      }

      playRequestId += 1;
      const safeTrack = Object.freeze({
        ...track,
        audioUrl: track.audioUrl.trim(),
      });
      set({
        activeTrack: safeTrack,
        playbackError: null,
        status: "loading",
      });
      getEngine().load(safeTrack.audioUrl);
    },

    play,

    togglePlayback: async () => {
      const { snapshot, activeTrack, pause: pauseTrack } = get();
      if (!activeTrack) return;

      if (snapshot.paused || snapshot.ended) {
        await play();
      } else {
        pauseTrack();
      }
    },

    pause: () => {
      playRequestId += 1;
      engine?.pause();
    },

    seekTo: (seconds) => engine?.seekTo(seconds),
    setVolume: (volume) => getEngine().setVolume(volume),
    setMuted: (muted) => getEngine().setMuted(muted),

    toggleMuted: () => {
      const { muted } = get().snapshot;
      getEngine().setMuted(!muted);
    },

    clearTrack: () => {
      playRequestId += 1;
      unsubscribeFromEngine?.();
      unsubscribeFromEngine = null;
      engine?.destroy();
      engine = null;
      set({
        activeTrack: null,
        snapshot: INITIAL_AUDIO_SNAPSHOT,
        status: "idle",
        playbackError: null,
      });
    },
  };
});
