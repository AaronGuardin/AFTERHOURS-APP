import type { Beat } from "../types/beat.types";
import { AddToCartButton } from "@/features/cart/components/AddToCartButton";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { catalogTermKey } from "@/i18n/catalog-term";

type BeatsListProps = {
  beats: Beat[];
};

export function BeatsList({ beats }: BeatsListProps) {
  const { t } = useTranslation();
  return (
    <div className="divide-y divide-border/70 border-y border-border/70">
      {beats.map((beat, index) => (
        <article
          key={beat.id}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-2 py-3 transition-colors hover:bg-card/60 sm:gap-4 sm:px-3 lg:grid-cols-[minmax(0,1fr)_140px_100px_80px_auto]"
          aria-label={t("beats.beatByProducer", {
            title: beat.title,
            producer: beat.producer,
          })}
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="hidden w-6 shrink-0 text-right text-xs tabular-nums text-muted-foreground sm:block">
              {String(index + 1).padStart(2, "0")}
            </span>
            <img
              src={beat.artwork}
              alt=""
              className="size-14 shrink-0 rounded-lg object-cover sm:size-16"
              loading="lazy"
            />
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-foreground sm:text-base">
                <Link
                  to={`/beats/${beat.id}`}
                  className="rounded-sm outline-none hover:text-brand-accent focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {beat.title}
                </Link>
              </h2>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">
                {beat.producer}
              </p>
              <p className="mt-1 truncate text-xs text-muted-foreground lg:hidden">
                {beat.genre} <span aria-hidden="true">·</span> {beat.bpm}{" "}
                {t("formats.bpm")} <span aria-hidden="true">·</span>{" "}
                {t(catalogTermKey(beat.key), { defaultValue: beat.key })}
              </p>
            </div>
          </div>

          <p className="hidden truncate text-sm text-muted-foreground lg:block">
            {beat.genre}
          </p>
          <p className="hidden text-sm tabular-nums text-muted-foreground lg:block">
            {beat.bpm} {t("formats.bpm")}
          </p>
          <p className="hidden text-sm tabular-nums text-muted-foreground lg:block">
            {beat.duration}
          </p>
          <AddToCartButton beat={beat} />
        </article>
      ))}
    </div>
  );
}
