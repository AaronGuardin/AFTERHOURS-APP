import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { Beat } from "@/features/beats/types/beat.types";

import type { AddBeatResult, CartItem } from "../types/cart.types";

type CartStore = {
  items: CartItem[];
  addBeat: (beat: Beat) => AddBeatResult;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addBeat: (beat) => {
        const license = "mp3";
        if (!beat.licenses.includes(license)) return "license-unavailable";

        const id = `beat:${beat.id}:${license}`;
        if (get().items.some((item) => item.id === id)) return "already-added";

        const item: CartItem = {
          id,
          beatId: beat.id,
          title: beat.title,
          producer: beat.producer,
          artwork: beat.artwork,
          license,
          price: beat.price,
        };

        set((state) => ({ items: [...state.items, item] }));
        return "added";
      },

      removeItem: (itemId) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== itemId),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "afterhours-cart",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export const selectCartSubtotal = (items: CartItem[]) =>
  items.reduce((total, item) => total + item.price, 0);
