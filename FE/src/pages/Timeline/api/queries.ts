import { getTimeline } from "@/services/Timeline.service";
import { useQuery } from "@tanstack/react-query";

export const useGetTimelineGraph = (period: string) => {
  return useQuery({
    queryKey: ["graph", period],
    queryFn: () => getTimeline(period),
  });
};
