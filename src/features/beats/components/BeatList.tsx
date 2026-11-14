import { useBeats } from "../hooks/use-beats";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";

export function BeatsList() {
  const { data: beats, isPending, isError, refetch } = useBeats();

  if (isPending) {
    return <LoadingState label="Loading beats…" />;
  }

  if (isError) {
    return (
      <ErrorState
        title="We couldn’t load the beats"
        description="Check your connection and try again."
        onRetry={() => void refetch()}
      />
    );
  }

  if (beats.length === 0) {
    return (
      <EmptyState
        title="No beats yet"
        description="There aren’t any beats to show right now. Check back soon."
      />
    );
  }

  return (
    <div>
      {beats.map((beat) => (
        <div key={beat.id}>
          <h2>{beat.title}</h2>
          <p>{beat.producer}</p>
          <p>${beat.price}</p>
        </div>
      ))}
    </div>
  );
}
