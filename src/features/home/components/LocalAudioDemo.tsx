import { Music2, Play } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { useAudioStore } from "@/features/audio/store/audio.store";
import type { AudioTrack } from "@/features/audio/types/audio.types";

const demoTrack: AudioTrack = {
  id: "demo-cursed-meadow",
  title: "အချစ်လေးဘယ်ရောက်",
  artist: "Cursed Meadow",
  audioUrl: "/audio/demo-preview.mp3",
};

export function LocalAudioDemo() {
  const { t } = useTranslation();
  const activeTrack = useAudioStore((state) => state.activeTrack);
  const loadTrack = useAudioStore((state) => state.loadTrack);

  return (
    <aside className="w-full max-w-md rounded-2xl border border-border/80 bg-card/90 p-3 shadow-2xl shadow-black/25 backdrop-blur-xl sm:p-4">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="grid size-14 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-accent/35 via-brand-highlight/20 to-card text-brand-highlight sm:size-16"
        >
          <Music2 className="size-6" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-highlight">
            {t("home.localAudioDemo")}
          </p>
          <h2 className="mt-1 truncate font-semibold">{demoTrack.title}</h2>
          <p className="mt-0.5 truncate text-xs text-muted-foreground">
            {t("home.localDemoBy", { producer: demoTrack.artist })}
          </p>
        </div>
        <Button
          type="button"
          size="icon"
          className="size-10 shrink-0 rounded-full bg-brand-accent text-white hover:bg-brand-accent/85"
          aria-label={t("home.loadDemoPlayer")}
          onClick={() => loadTrack(demoTrack)}
        >
          <Play aria-hidden="true" className="fill-current" />
        </Button>
      </div>
      {activeTrack?.id === demoTrack.id && (
        <p className="mt-3 border-t border-border/70 pt-2 text-xs text-muted-foreground">
          {t("home.loadedInPlayer")}
        </p>
      )}
    </aside>
  );
}
