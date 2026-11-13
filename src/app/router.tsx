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
        ],
      },
    ],
  },
]);
