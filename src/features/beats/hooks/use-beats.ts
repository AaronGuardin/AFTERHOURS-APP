import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/libs/api-client";
import type { Beat } from "../types/beat.types";

export function useBeats() {
  return useQuery({
    queryKey: ["beats"],
    queryFn: async () => {
      const response = await apiClient.get<Beat[]>("/"); //TODO implement with real api url

      return response.data;
    },
  });
}
