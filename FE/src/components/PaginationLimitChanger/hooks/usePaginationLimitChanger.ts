import { useMemo, useState } from "react";

export const paginationLimitList = [10, 25, 50, 100];

export type PaginationType = {
  limit: number;
  offset: number;
};

export type SetPaginationCountType = React.Dispatch<
  React.SetStateAction<number>
>;

export interface UseTablePaginationLimitChanger {
  currentPage: number;
  limit: number;
  pagination: PaginationType;
  totalPages: number;
  pages: (number | "...")[];
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClickPage: (page: number) => void;
  onChangeLimit: (selectedPaginationLimit: string) => void;
  setCount: SetPaginationCountType;
  handleResetPagination: () => void;
}

const getTotalPages = (count: number, limit: number) =>
  Math.max(1, Math.ceil((count || 0) / Math.max(1, limit || 1)));

const buildPages = (current: number, total: number): (number | "...")[] => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages = new Set<number>();
  pages.add(1);
  pages.add(total);

  for (const p of [current - 1, current, current + 1]) {
    if (p >= 1 && p <= total) pages.add(p);
  }
  pages.add(2);
  pages.add(total - 1);

  const sorted = Array.from(pages).sort((a, b) => a - b);

  const withEllipses: (number | "...")[] = [];
  for (let i = 0; i < sorted.length; i++) {
    const cur = sorted[i];
    const prev = sorted[i - 1];
    if (i > 0 && cur - prev > 1) withEllipses.push("...");
    withEllipses.push(cur);
  }
  return withEllipses;
};

const useTablePaginationLimitChanger = (): UseTablePaginationLimitChanger => {
  const [count, setCount] = useState(0);
  const [pagination, setPagination] = useState<PaginationType>({
    limit: paginationLimitList[0],
    offset: 0,
  });

  const currentPage = Math.floor(pagination.offset / pagination.limit) + 1;
  const totalPages = useMemo(
    () => getTotalPages(count, pagination.limit),
    [count, pagination.limit]
  );

  const pages = useMemo(
    () => buildPages(currentPage, totalPages),
    [currentPage, totalPages]
  );

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  const onClickPage = (page: number) => {
    setPagination((prev) => ({
      ...prev,
      offset: (page - 1) * prev.limit,
    }));
  };

  const onPrev = () => hasPrev && onClickPage(currentPage - 1);
  const onNext = () => hasNext && onClickPage(currentPage + 1);

  const onChangeLimit = (selectedPaginationLimit: string) => {
    const nextLimit = parseInt(selectedPaginationLimit, 10);
    setPagination(() => ({
      limit: nextLimit,
      offset: 0,
    }));
  };

  const handleResetPagination = () =>
    setPagination({
      limit: paginationLimitList[0],
      offset: 0,
    });

  return {
    currentPage,
    limit: pagination.limit,
    pagination,
    totalPages,
    pages,
    hasPrev,
    hasNext,
    onPrev,
    onNext,
    onClickPage,
    onChangeLimit,
    setCount,
    handleResetPagination,
  };
};

export default useTablePaginationLimitChanger;
