import { useQuery } from "@tanstack/react-query";

import { fetchBeats, type BeatApiParams } from "../services/beats-api";

export function useBeats(params: BeatApiParams = {}) {
  return useQuery({
    queryKey: ["beats", params],
    queryFn: () => fetchBeats(params),
  });
}
