import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";

import { Container } from "@/components/layout/Container";

export function NavbarAnnouncement() {
  const { t } = useTranslation();
  return (
    <div className="hidden border-b border-white/10 bg-zinc-950 text-zinc-100 sm:block dark:bg-black">
      <Container width="wide">
        <div className="flex h-9 items-center justify-between gap-4 text-xs">
          <p className="flex items-center gap-2.5 text-zinc-300">
            <span className="rounded-full bg-brand-highlight/15 px-2 py-1 text-[9px] font-semibold tracking-[0.16em] text-brand-highlight">
              {t("announcement.brandSelect")}
            </span>
            {t("announcement.description")}
          </p>
          <Link
            to="/beats"
            className="inline-flex items-center gap-1.5 font-medium text-zinc-100 transition-colors hover:text-brand-highlight"
          >
            {t("common.browseBeats")}{" "}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        </div>
      </Container>
    </div>
  );
}
