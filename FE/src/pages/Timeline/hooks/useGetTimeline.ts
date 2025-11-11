import { useEffect, useRef, useState } from "react";
import { useGetTimelineGraph } from "../api/queries";
import { useQueryClient } from "@tanstack/react-query";
import { io, Socket } from "socket.io-client";

export type Period = "daily" | "weekly" | "monthly";

export const useGetTimeline = (initialPeriod: Period) => {
  const [period, setPeriod] = useState<Period>(initialPeriod);
  const { data, isLoading } = useGetTimelineGraph(period);
  const queryClient = useQueryClient();
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!socketRef.current) {
      socketRef.current = io("http://localhost:3000", {
        transports: ["websocket"],
      });
      socketRef.current.on("graph:changed", () => {
        queryClient.invalidateQueries({ queryKey: ["timeline", period] });
      });
    }
    return () => {
      socketRef.current?.off("graph:changed");
    };
  }, [period, queryClient]);

  return { period, setPeriod, data, isLoading };
};
