import type {
  AudioEngineListener,
  AudioEngineSnapshot,
} from "../types/audio.types";

const EMPTY_SNAPSHOT: AudioEngineSnapshot = Object.freeze({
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

const AUDIO_EVENTS = [
  "loadstart",
  "loadedmetadata",
  "durationchange",
  "timeupdate",
  "play",
  "pause",
  "ended",
  "volumechange",
  "canplay",
  "error",
] as const;

/** Browser audio control and event source. UI and app state belong elsewhere. */
export class AudioEngine {
  private readonly audio: HTMLAudioElement;
  private readonly listeners = new Set<AudioEngineListener>();
  private snapshot: AudioEngineSnapshot;
  private disposed = false;

  constructor(audio: HTMLAudioElement = new Audio()) {
    this.audio = audio;
    this.audio.preload = "metadata";
    this.snapshot = this.readSnapshot();

    for (const eventName of AUDIO_EVENTS) {
      this.audio.addEventListener(eventName, this.handleAudioEvent);
    }
  }

  /** Subscribe to audio element changes. Returns an unsubscribe function. */
  subscribe = (listener: AudioEngineListener): (() => void) => {
    this.assertActive();
    this.listeners.add(listener);

    return () => this.listeners.delete(listener);
  };

  /** Read the last state published by the audio element or an engine command. */
  getSnapshot = (): AudioEngineSnapshot => {
    return this.snapshot;
  };

  private readSnapshot(): AudioEngineSnapshot {
    return Object.freeze({
      source: this.audio.currentSrc || this.audio.src || null,
      currentTime: this.audio.currentTime,
      duration: Number.isFinite(this.audio.duration) ? this.audio.duration : 0,
      volume: this.audio.volume,
      muted: this.audio.muted,
      paused: this.audio.paused,
      ended: this.audio.ended,
      ready: this.audio.readyState >= 1,
      error: this.audio.error
        ? `Audio playback error (${this.audio.error.code})`
        : null,
    });
  }

  /** Load a preview URL. This does not start playback. */
  load(source: string): void {
    this.assertActive();
    const normalizedSource = source.trim();

    if (!normalizedSource) {
      throw new TypeError("Audio source must be a non-empty URL");
    }

    this.audio.pause();
    this.audio.src = normalizedSource;
    this.audio.load();
    this.emit();
  }

  /** Start or resume playback. Browser autoplay restrictions may reject this promise. */
  async play(): Promise<void> {
    this.assertActive();
    await this.audio.play();
  }

  pause(): void {
    this.assertActive();
    this.audio.pause();
  }

  seekTo(seconds: number): void {
    this.assertActive();

    if (!Number.isFinite(seconds)) {
      throw new TypeError("Seek position must be a finite number");
    }

    const duration = Number.isFinite(this.audio.duration)
      ? this.audio.duration
      : 0;
    this.audio.currentTime = Math.min(
      Math.max(seconds, 0),
      duration || Infinity,
    );
    this.emit();
  }

  setVolume(volume: number): void {
    this.assertActive();

    if (!Number.isFinite(volume)) {
      throw new TypeError("Volume must be a finite number");
    }

    this.audio.volume = Math.min(Math.max(volume, 0), 1);
    this.emit();
  }

  setMuted(muted: boolean): void {
    this.assertActive();
    this.audio.muted = muted;
    this.emit();
  }

  /** Stop playback, release the current media resource, and remove listeners. */
  destroy(): void {
    if (this.disposed) return;

    this.disposed = true;
    for (const eventName of AUDIO_EVENTS) {
      this.audio.removeEventListener(eventName, this.handleAudioEvent);
    }

    this.audio.pause();
    this.audio.removeAttribute("src");
    this.audio.load();
    this.listeners.clear();
    this.snapshot = EMPTY_SNAPSHOT;
  }

  private readonly handleAudioEvent = (): void => {
    this.emit();
  };

  private emit(): void {
    if (this.disposed) return;

    this.snapshot = this.readSnapshot();
    for (const listener of this.listeners) listener(this.snapshot);
  }

  private assertActive(): void {
    if (this.disposed) {
      throw new Error("AudioEngine has been destroyed");
    }
  }
}
