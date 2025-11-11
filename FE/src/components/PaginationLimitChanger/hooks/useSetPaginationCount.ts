import { useEffect } from "react";

export const useSetPaginationCount = (total: number | undefined, setCount: (value: number) => void) => {
  useEffect(() => {
    if (typeof total === "number") {
      setCount(total);
    }
  }, [total, setCount]);
};