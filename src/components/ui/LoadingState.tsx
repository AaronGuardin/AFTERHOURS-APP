import { LoaderCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

type LoadingStateProps = {
  label?: string;
  className?: string;
};

export function LoadingState({ label, className = "" }: LoadingStateProps) {
  const { t } = useTranslation();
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
      <span>{label ?? t("common.loading")}</span>
    </div>
  );
}
