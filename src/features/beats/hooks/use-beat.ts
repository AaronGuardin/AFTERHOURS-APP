import { useQuery } from "@tanstack/react-query";

import { fetchBeat } from "../services/beats-api";

export function useBeat(beatId: string | undefined) {
  return useQuery({
    queryKey: ["beats", beatId],
    queryFn: () => fetchBeat(beatId!),
    enabled: Boolean(beatId),
  });
}
