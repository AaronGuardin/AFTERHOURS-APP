import { createBrowserRouter } from "react-router";

import { RootLayout } from "@/layouts/RootLayout";
import { MainLayout } from "@/layouts/MainLayout";

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      {
        Component: MainLayout,
        children: [
          {
            path: "/",
            lazy: async () => {
              const { HomePage } = await import("@/features/home/HomePage");

              return {
                Component: HomePage,
              };
            },
          },
          {
            path: "/beats",
            lazy: async () => {
              const { BeatsPage } = await import("@/features/beats/BeatsPage");

              return {
                Component: BeatsPage,
              };
            },
          },
          {
            path: "/beats/:beatId",
            lazy: async () => {
              const { BeatDetailsPage } =
                await import("@/features/beats/BeatDetailsPage");
              return { Component: BeatDetailsPage };
            },
          },
          {
            path: "/producers",
            lazy: async () => {
              const { ProducersPage } =
                await import("@/features/producers/ProducersPage");
              return { Component: ProducersPage };
            },
          },
          {
            path: "/genres",
            lazy: async () => {
              const { GenresPage } =
                await import("@/features/genres/GenresPage");
              return { Component: GenresPage };
            },
          },
          {
            path: "/pricing",
            lazy: async () => {
              const { PricingPage } =
                await import("@/features/pricing/PricingPage");
              return { Component: PricingPage };
            },
          },
          {
            path: "/sell",
            lazy: async () => {
              const { SellPage } =
                await import("@/features/producers/SellPage");
              return { Component: SellPage };
            },
          },
          {
            path: "/cart",
            lazy: async () => {
              const { CartPage } = await import("@/features/cart/CartPage");
              return { Component: CartPage };
            },
          },
          {
            path: "/sign-in",
            lazy: async () => {
              const { SignInPage } = await import("@/features/auth/SignInPage");
              return { Component: SignInPage };
            },
          },
          {
            path: "/sign-up",
            lazy: async () => {
              const { SignUpPage } = await import("@/features/auth/SignUpPage");
              return { Component: SignUpPage };
            },
          },
          {
            path: "*",
            lazy: async () => {
              const { NotFoundPage } = await import("@/app/NotFoundPage");
              return { Component: NotFoundPage };
            },
          },
        ],
      },
    ],
  },
]);
