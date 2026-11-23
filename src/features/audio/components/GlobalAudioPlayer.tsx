import { Music2, Pause, Play, Volume2, VolumeX, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { useAudioStore } from "../store/audio.store";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export function GlobalAudioPlayer() {
  const { t } = useTranslation();
  const track = useAudioStore((state) => state.activeTrack);
  const snapshot = useAudioStore((state) => state.snapshot);
  const status = useAudioStore((state) => state.status);
  const playbackError = useAudioStore((state) => state.playbackError);
  const togglePlayback = useAudioStore((state) => state.togglePlayback);
  const seekTo = useAudioStore((state) => state.seekTo);
  const setVolume = useAudioStore((state) => state.setVolume);
  const toggleMuted = useAudioStore((state) => state.toggleMuted);
  const clearTrack = useAudioStore((state) => state.clearTrack);

  if (!track) return null;

  const isPlaying = status === "playing";
  const progress = snapshot.duration
    ? Math.min((snapshot.currentTime / snapshot.duration) * 100, 100)
    : 0;
  const statusMessage = playbackError
    ? t(playbackError)
    : snapshot.error
      ? t("audio.playbackError", { code: snapshot.error })
      : null;

  return (
    <aside
      aria-label={t("audio.player")}
      className="fixed inset-x-3 bottom-3 z-40 rounded-2xl border border-white/10 bg-[color-mix(in_oklch,var(--card),black_12%)]/95 p-3 text-card-foreground shadow-[0_16px_48px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:inset-x-5 sm:bottom-5 sm:p-3.5 lg:left-1/2 lg:right-auto lg:w-[min(820px,calc(100vw-3rem))] lg:-translate-x-1/2"
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2.5 lg:grid-cols-[minmax(180px,0.9fr)_minmax(220px,1.2fr)_auto] lg:gap-x-6">
        <div className="flex min-w-0 items-center gap-3">
          {track.coverUrl ? (
            <img
              src={track.coverUrl}
              alt=""
              className="size-11 shrink-0 rounded-lg object-cover shadow-sm sm:size-12"
            />
          ) : (
            <div className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary sm:size-12">
              <Music2 className="size-5" aria-hidden="true" />
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight">
              {track.title}
            </p>
            <p
              className={`truncate text-xs ${statusMessage ? "text-destructive" : "text-muted-foreground"}`}
              role={statusMessage ? "alert" : "status"}
              aria-live="polite"
            >
              {statusMessage ??
                (status === "loading"
                  ? t("audio.loadingPreview")
                  : track.artist)}
            </p>
          </div>
        </div>

        <div className="col-span-2 flex min-w-0 items-center gap-2.5 text-[11px] tabular-nums text-muted-foreground lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:gap-3">
          <Button
            type="button"
            variant="default"
            size="icon-lg"
            className="size-10 rounded-full shadow-md shadow-primary/20 sm:size-11"
            onClick={() => void togglePlayback()}
            aria-label={t(isPlaying ? "audio.pauseTrack" : "audio.playTrack", {
              title: track.title,
            })}
            aria-pressed={isPlaying}
          >
            {isPlaying ? (
              <Pause fill="currentColor" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5" fill="currentColor" aria-hidden="true" />
            )}
          </Button>
          <span className="hidden w-8 text-right sm:inline">
            {formatTime(snapshot.currentTime)}
          </span>
          <input
            type="range"
            min={0}
            max={snapshot.duration || 1}
            step={0.1}
            value={Math.min(snapshot.currentTime, snapshot.duration || 1)}
            onChange={(event) => seekTo(Number(event.currentTarget.value))}
            disabled={!snapshot.ready || snapshot.duration <= 0}
            aria-label={t("audio.seek")}
            style={{
              background: `linear-gradient(to right, var(--color-brand-highlight) 0%, var(--color-brand-accent) ${progress}%, color-mix(in oklch, var(--muted-foreground), transparent 70%) ${progress}%, color-mix(in oklch, var(--muted-foreground), transparent 70%) 100%)`,
            }}
            className="h-1 min-w-0 flex-1 cursor-pointer appearance-none rounded-full accent-primary disabled:cursor-not-allowed disabled:opacity-50 [&::-moz-range-thumb]:size-2.5 [&::-moz-range-thumb]:appearance-none [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-foreground [&::-webkit-slider-thumb]:size-2.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground"
          />
          <span className="w-8">{formatTime(snapshot.duration)}</span>
        </div>

        <div className="flex items-center justify-end gap-1 lg:col-start-3 lg:row-start-1 lg:gap-1.5">
          <div className="hidden items-center gap-1 sm:flex">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={toggleMuted}
              aria-label={t(snapshot.muted ? "audio.unmute" : "audio.mute")}
              aria-pressed={snapshot.muted}
            >
              {snapshot.muted || snapshot.volume === 0 ? (
                <VolumeX aria-hidden="true" />
              ) : (
                <Volume2 aria-hidden="true" />
              )}
            </Button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={snapshot.volume}
              onChange={(event) => setVolume(Number(event.currentTarget.value))}
              aria-label={t("audio.volume")}
              className="h-1 w-16 cursor-pointer accent-primary"
            />
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={clearTrack}
            aria-label={t("audio.closePlayer")}
            className="text-muted-foreground"
          >
            <X aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-brand-highlight/70 via-brand-accent/60 to-transparent lg:inset-x-8"
        aria-hidden="true"
      />
    </aside>
  );
}
