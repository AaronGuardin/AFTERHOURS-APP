import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import type { Beat } from "@/features/beats/types/beat.types";
import { useCartStore } from "@/features/cart/store/cart.store";

type AddToCartButtonProps = {
  beat: Beat;
};

export function AddToCartButton({ beat }: AddToCartButtonProps) {
  const addBeat = useCartStore((state) => state.addBeat);

  function handleAddToCart() {
    const result = addBeat(beat);

    if (result === "added") {
      toast.success(`${beat.title} added to cart.`);
    } else if (result === "already-added") {
      toast.info(`${beat.title} is already in your cart.`);
    } else {
      toast.info("The MP3 license is not available for this beat.");
    }
  }

  return (
    <Button
      type="button"
      size="sm"
      variant="secondary"
      className="rounded-lg px-2.5 text-brand-highlight sm:px-3"
      aria-label={`Add ${beat.title} to cart for $${beat.price}`}
      onClick={handleAddToCart}
    >
      <ShoppingCart aria-hidden="true" />
      <span>${beat.price}</span>
    </Button>
  );
}
