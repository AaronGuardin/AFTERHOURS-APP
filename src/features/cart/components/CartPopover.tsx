import { Link } from "react-router";
import { ShoppingBag, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  selectCartSubtotal,
  useCartStore,
} from "@/features/cart/store/cart.store";

type CartPopoverProps = {
  placement?: "header" | "menu";
  onNavigate?: () => void;
};

export function CartPopover({
  placement = "header",
  onNavigate,
}: CartPopoverProps) {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = selectCartSubtotal(items);

  function handleCheckout() {
    toast.info(
      "Checkout will be available when the marketplace backend is ready.",
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        {placement === "menu" ? (
          <Button
            type="button"
            variant="outline"
            className="w-full justify-between"
            aria-label={`Open cart, ${items.length} ${items.length === 1 ? "item" : "items"}`}
          >
            <span className="inline-flex items-center gap-2">
              <ShoppingBag aria-hidden="true" />
              Cart
            </span>
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs tabular-nums">
              {items.length}
            </span>
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="relative hidden md:inline-flex"
            aria-label={`Cart, ${items.length} ${items.length === 1 ? "item" : "items"}`}
            title="Cart"
          >
            <ShoppingBag aria-hidden="true" />
            {items.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 grid min-h-4 min-w-4 place-items-center rounded-full bg-brand-highlight px-1 text-[10px] font-semibold leading-none text-white">
                {items.length > 99 ? "99+" : items.length}
              </span>
            )}
          </Button>
        )}
      </PopoverTrigger>

      <PopoverContent
        align="end"
        className="w-[min(24rem,calc(100vw-2rem))] p-0"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border/70 p-4">
          <div>
            <h2 className="font-semibold">Your cart</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {items.length} {items.length === 1 ? "beat" : "beats"} · Demo cart
            </p>
          </div>
          {items.length > 0 && (
            <Button type="button" variant="ghost" size="sm" onClick={clearCart}>
              Clear cart
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="px-5 py-8 text-center">
            <ShoppingBag
              aria-hidden="true"
              className="mx-auto size-6 text-muted-foreground"
            />
            <p className="mt-3 text-sm font-medium">Your cart is empty</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Add a beat from the catalog to see it here.
            </p>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="mt-4 rounded-lg"
            >
              <Link to="/beats" onClick={onNavigate}>
                Browse beats
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="max-h-72 divide-y divide-border/70 overflow-y-auto px-4">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-3">
                  <img
                    src={item.artwork}
                    alt=""
                    className="size-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{item.title}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">
                      {item.producer} · {item.license.toUpperCase()} lease
                    </p>
                    <p className="mt-1 text-xs font-semibold text-brand-highlight">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Remove ${item.title} from cart`}
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>

            <div className="border-t border-border/70 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold tabular-nums">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <Button
                type="button"
                className="mt-3 w-full"
                onClick={handleCheckout}
              >
                Checkout
              </Button>
              <Button asChild variant="link" size="sm" className="mt-1 w-full">
                <Link to="/cart" onClick={onNavigate}>
                  Open full cart
                </Link>
              </Button>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                Checkout is not connected in this demo.
              </p>
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}
