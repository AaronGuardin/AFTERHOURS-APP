import { lazy, Suspense } from "react";
import { Outlet } from "react-router";

import { Navbar } from "@/components/layout/navbar/Navbar";
import { useAudioStore } from "@/features/audio/store/audio.store";

const GlobalAudioPlayer = lazy(() =>
  import("@/features/audio/components/GlobalAudioPlayer").then((module) => ({
    default: module.GlobalAudioPlayer,
  })),
);

export function MainLayout() {
  const hasActiveTrack = useAudioStore((state) => state.activeTrack !== null);

  return (
    <div className={hasActiveTrack ? "pb-20" : undefined}>
      <Navbar />

      <Outlet />

      <footer>Footer</footer>
      <Suspense fallback={null}>
        <GlobalAudioPlayer />
      </Suspense>
    </div>
  );
}
