import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export function NavbarSearch() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedQuery = query.trim();

    void navigate({
      pathname: "/beats",
      search: trimmedQuery ? `?q=${encodeURIComponent(trimmedQuery)}` : "",
    });
    setIsOpen(false);
  }

  return (
    <div className="ml-auto flex shrink-0 items-center gap-0 sm:gap-1 lg:ml-6 lg:min-w-0 lg:flex-1">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={t("common.openBeatSearch")}
            title={t("common.searchBeats")}
          >
            <Search aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          className="w-[min(24rem,calc(100vw-2rem))] p-3 lg:hidden"
        >
          <form
            role="search"
            aria-label={t("common.searchBeats")}
            onSubmit={submitSearch}
          >
            <label className="sr-only" htmlFor="navbar-search-mobile">
              {t("common.searchDescription")}
            </label>
            <div className="flex items-center gap-2">
              <Input
                id="navbar-search-mobile"
                type="search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("common.searchShortPlaceholder")}
                className="h-10 rounded-xl border-border/80 bg-card"
              />
              <Button
                type="submit"
                size="icon"
                className="size-10 rounded-xl"
                aria-label={t("common.search")}
              >
                <Search aria-hidden="true" />
              </Button>
            </div>
          </form>
        </PopoverContent>
      </Popover>

      <form
        role="search"
        aria-label={t("common.searchBeats")}
        onSubmit={submitSearch}
        className="relative hidden w-full max-w-2xl lg:mx-auto lg:block"
      >
        <label className="sr-only" htmlFor="navbar-search-desktop">
          {t("common.searchDescription")}
        </label>
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-muted-foreground"
        />
        <Input
          id="navbar-search-desktop"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={t("common.searchPlaceholder")}
          className="h-11 rounded-full border-border/70 bg-muted/35 pr-24 pl-11 text-sm shadow-none transition-colors placeholder:text-muted-foreground/80 hover:bg-muted/55 focus-visible:bg-background focus-visible:ring-2 focus-visible:ring-ring/20"
        />
        <Button
          type="submit"
          variant="secondary"
          size="sm"
          className="absolute top-1/2 right-1.5 h-8 -translate-y-1/2 rounded-full px-3 text-xs font-medium"
        >
          {t("common.search")}
        </Button>
      </form>
    </div>
  );
}
