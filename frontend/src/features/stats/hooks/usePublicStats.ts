import { useQuery } from "@tanstack/react-query";
import { getPublicStats } from "../api/statsApi";

export const usePublicStats = () =>
  useQuery({
    queryKey: ["public-stats"],
    queryFn: getPublicStats,
    staleTime: 5 * 60 * 1000,
    retry: 1,
    select: (res) => res.data,
  });
