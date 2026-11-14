import { LoaderCircle } from "lucide-react";

type LoadingStateProps = {
  label?: string;
  className?: string;
};

export function LoadingState({
  label = "Loading…",
  className = "",
}: LoadingStateProps) {
  return (
    <div
      className={`flex min-h-32 items-center justify-center gap-3 text-sm text-muted-foreground ${className}`}
      role="status"
      aria-live="polite"
    >
      <LoaderCircle
        className="size-5 animate-spin text-primary motion-reduce:animate-none"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
