import { CircleAlert } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "./button";

type ErrorStateProps = {
  title?: string;
  description: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
};

export function ErrorState({
  title,
  description,
  onRetry,
  retryLabel,
  className = "",
}: ErrorStateProps) {
  const { t } = useTranslation();
  return (
    <div
      className={`flex min-h-48 flex-col items-center justify-center gap-3 rounded-xl border border-destructive/30 bg-card px-6 py-8 text-center ${className}`}
      role="alert"
    >
      <CircleAlert className="size-6 text-destructive" aria-hidden="true" />
      <h2 className="text-lg font-semibold">
        {title ?? t("common.somethingWentWrong")}
      </h2>
      <p className="max-w-prose text-sm text-muted-foreground">{description}</p>
      {onRetry ? (
        <Button type="button" variant="outline" onClick={onRetry}>
          {retryLabel ?? t("common.tryAgain")}
        </Button>
      ) : null}
    </div>
  );
}
