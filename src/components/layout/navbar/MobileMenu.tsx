import { useState } from "react";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { NavbarActions } from "./NavbarActions";
import { NavbarLinks } from "./NavbarLinks";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="md:hidden">
        <SheetHeader>
          <SheetTitle className="text-lg font-semibold tracking-tight">
            AFTERHOURS
          </SheetTitle>
          <SheetDescription>Find a beat and make it yours.</SheetDescription>
        </SheetHeader>

        <div className="flex-1">
          <NavbarLinks orientation="vertical" onNavigate={closeMenu} />
        </div>

        <div className="border-t border-border/70 pt-4">
          <NavbarActions placement="menu" onNavigate={closeMenu} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
