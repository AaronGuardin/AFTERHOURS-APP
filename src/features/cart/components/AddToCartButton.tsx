import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import type { Beat } from "@/features/beats/types/beat.types";
import { useCartStore } from "@/features/cart/store/cart.store";

type AddToCartButtonProps = {
  beat: Beat;
};

export function AddToCartButton({ beat }: AddToCartButtonProps) {
  const { t } = useTranslation();
  const addBeat = useCartStore((state) => state.addBeat);

  function handleAddToCart() {
    const result = addBeat(beat);

    if (result === "added") {
      toast.success(t("cart.addedToCart", { title: beat.title }));
    } else if (result === "already-added") {
      toast.info(t("cart.alreadyInCart", { title: beat.title }));
    } else {
      toast.info(t("cart.mp3Unavailable"));
    }
  }

  return (
    <Button
      type="button"
      size="sm"
      variant="secondary"
      className="rounded-lg px-2.5 text-brand-highlight sm:px-3"
      aria-label={t("cart.addForPrice", {
        title: beat.title,
        price: beat.price,
      })}
      onClick={handleAddToCart}
    >
      <ShoppingCart aria-hidden="true" />
      <span>${beat.price}</span>
    </Button>
  );
}
