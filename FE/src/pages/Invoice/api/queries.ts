import { getProductList } from "./../../../services/Product.service";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { getInvoiceList } from "../../../services/Invoice.service";
import type { GetPaginationTypeProps } from "@/utils/getPagination";

export const useGetInvoiceList = (params: GetPaginationTypeProps) => {
  return useQuery({
    queryKey: ["invoice-list", params],
    queryFn: () => getInvoiceList(params),
  });
};

export function useInfiniteProducts({
  search,
  limit = 10,
}: {
  search?: string;
  limit?: number;
}) {
  return useInfiniteQuery({
    queryKey: ["products", { search, limit }],
    queryFn: ({ pageParam = 0 }) =>
      getProductList({ offset: pageParam as number, limit, search }),
    getNextPageParam: (lastPage, allPages) => {
      const lastCount = lastPage.length;
      if (lastCount < limit) return undefined;
      const nextOffset = allPages.reduce((sum, p) => sum + p.length, 0);
      return nextOffset;
    },
    initialPageParam: 0,
  });
}
