import { useGetInvoiceList } from "../api/queries";
import { useSetPaginationCount } from "@/components/PaginationLimitChanger/hooks/useSetPaginationCount";

interface useInvoiceListProps {
  pagination: {
    limit?: number;
    offset?: number;
  }
  setCount: React.Dispatch<React.SetStateAction<number>>;
}

const useInvoiceList = ({ pagination, setCount }: useInvoiceListProps) => {
  const { data } = useGetInvoiceList({ pagination });
  useSetPaginationCount(data?.count, setCount);
  console.log("data in hook",data)
  return {
    data: data ? data?.data : [],
  };
};

export default useInvoiceList;
