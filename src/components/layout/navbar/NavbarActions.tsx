import { Settings2, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type NavbarActionsProps = {
  placement?: "header" | "menu";
};

export function NavbarActions({ placement = "header" }: NavbarActionsProps) {
  if (placement === "menu") {
    return (
      <div className="flex flex-col gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => toast.info("Sign up will be available soon.")}
        >
          Sign up
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => toast.info("Sign in will be available soon.")}
        >
          Login
        </Button>
        <Button
          type="button"
          variant="outline"
          className="justify-center"
          onClick={() => toast.info("Your cart will be available soon.")}
        >
          <ShoppingBag aria-hidden="true" />
          Cart
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-0 sm:gap-1">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="hidden px-2 md:inline-flex"
        onClick={() => toast.info("Sign up will be available soon.")}
      >
        Sign up
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className="hidden px-2 md:inline-flex"
        onClick={() => toast.info("Sign in will be available soon.")}
      >
        Login
      </Button>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="hidden md:inline-flex"
        aria-label="Cart"
        title="Cart"
        onClick={() => toast.info("Your cart will be available soon.")}
      >
        <ShoppingBag aria-hidden="true" />
      </Button>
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
