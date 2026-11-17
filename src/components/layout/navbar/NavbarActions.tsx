import { ArrowUpRight, Settings2 } from "lucide-react";
import { Link } from "react-router";

import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CartPopover } from "@/features/cart/components/CartPopover";

type NavbarActionsProps = {
  placement?: "header" | "menu";
  onNavigate?: () => void;
};

export function NavbarActions({
  placement = "header",
  onNavigate,
}: NavbarActionsProps) {
  if (placement === "menu") {
    return (
      <div className="flex flex-col gap-2">
        <Button asChild variant="outline">
          <Link to="/sign-up" onClick={onNavigate}>
            Sign up
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/sign-in" onClick={onNavigate}>
            Sign in
          </Link>
        </Button>
        <Button asChild>
          <Link to="/sell" onClick={onNavigate}>
            Start selling beats <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
        <CartPopover placement="menu" onNavigate={onNavigate} />
      </div>
    );
  }

  return (
    <div className="flex items-center gap-0 sm:gap-1">
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="hidden px-2 md:inline-flex"
      >
        <Link to="/sign-up">Sign up</Link>
      </Button>
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="hidden px-2 md:inline-flex"
      >
        <Link to="/sign-in">Sign in</Link>
      </Button>
      <Button
        asChild
        className="hidden rounded-xl bg-gradient-to-r from-brand-accent to-brand-highlight px-4 font-semibold text-white shadow-sm shadow-brand-accent/20 hover:brightness-110 lg:inline-flex"
      >
        <Link to="/sell">
          Start selling <ArrowUpRight aria-hidden="true" />
        </Link>
      </Button>

      <CartPopover />
      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Settings and preferences"
            title="Settings and preferences"
          >
            <Settings2 aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-72">
          <div className="mb-4">
            <p className="text-sm font-semibold">Preferences</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Set your language and appearance.
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
            <span className="text-sm">Language</span>
            <LanguageSwitcher />
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-border pt-3">
            <span className="text-sm">Theme</span>
            <ThemeToggle />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
