import { useQuery } from "@tanstack/react-query";

import { mockBeats } from "../data/mock-beats";

export function useBeats() {
  return useQuery({
    queryKey: ["beats"],
    queryFn: async () => mockBeats,
    staleTime: Infinity,
  });
}
