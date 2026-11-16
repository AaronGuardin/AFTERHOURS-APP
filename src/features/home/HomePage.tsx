import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { useAudioStore } from "@/features/audio/store/audio.store";
import type { AudioTrack } from "@/features/audio/types/audio.types";
import { toast } from "sonner";

const demoTrack: AudioTrack = {
  id: "demo-cursed-meadow",
  title: "အချစ်လေးဘယ်ရောက်",
  artist: "Cursed Meadow · Demo preview",
  audioUrl: "/audio/demo-preview.mp3",
};

export function HomePage() {
  const activeTrack = useAudioStore((state) => state.activeTrack);
  const loadTrack = useAudioStore((state) => state.loadTrack);

  function handleTestToast() {
    toast.success("Toast is working!");
  }

  return (
    <main>
      <section className="py-12 md:py-16 lg:py-24">
        <Container>
          <h1 className="text-3xl font-bold md:text-4xl lg:text-5xl">
            Welcome to AFTERHOURS
          </h1>

          <p className="mt-4 text-muted-foreground">Discover your next beat.</p>

          <div className="mt-8 max-w-xl rounded-xl border border-border bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              Audio player demo
            </p>
            <h2 className="mt-2 text-lg font-semibold">{demoTrack.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              A local preview using the audio file you provided.
            </p>
            <Button
              type="button"
              className="mt-4"
              onClick={() => loadTrack(demoTrack)}
            >
              {activeTrack?.id === demoTrack.id
                ? "Reload player preview"
                : "Load player preview"}
            </Button>
          </div>

          <button
            type="button"
            onClick={handleTestToast}
            className="mt-6 rounded-md bg-primary px-4 py-2 text-primary-foreground"
          >
            Test Toast
          </button>
        </Container>
      </section>
    </main>
  );
}
