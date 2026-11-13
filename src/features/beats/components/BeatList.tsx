import { useBeats } from "../hooks/use-beats";

export function BeatsList() {
  const { data: beats, isPending, isError, error } = useBeats();

  if (isPending) {
    return <p>Loading beats...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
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
