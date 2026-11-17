import { Search } from "lucide-react";
import { Link } from "react-router";

import { Button } from "@/components/ui/button";

export function NavbarSearch() {
  return (
    <div className="ml-auto flex shrink-0 items-center gap-0 sm:gap-1">
      <Button
        asChild
        variant="ghost"
        size="icon"
        className="xl:hidden"
        aria-label="Search beats"
        title="Search beats"
      >
        <Link to="/beats">
          <Search aria-hidden="true" />
        </Link>
      </Button>
      <Button
        asChild
        variant="outline"
        className="hidden h-9 w-52 justify-start rounded-xl border-border/80 bg-muted/50 px-3 text-muted-foreground hover:bg-muted xl:inline-flex 2xl:w-60"
      >
        <Link to="/beats" aria-label="Search beats">
          <Search aria-hidden="true" />
          <span className="truncate font-normal">Search beats, artists...</span>
        </Link>
      </Button>
    </div>
  );
}
