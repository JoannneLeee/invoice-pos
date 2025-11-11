import { Link } from "react-router-dom";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import useInvoiceList from "./hooks/useInvoiceList";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { formatCurrency } from "@/utils/formatCurrency";
import useTablePaginationLimitChanger from "@/components/PaginationLimitChanger/hooks/usePaginationLimitChanger";
import type { Invoice } from "./api/interfaces";

const InvoiceList = () => {
  const {
    currentPage,
    pagination,
    pages,
    hasPrev,
    hasNext,
    onPrev,
    onNext,
    onClickPage,
    setCount,
  } = useTablePaginationLimitChanger();

  const { data } = useInvoiceList({
    pagination,
    setCount,
  });

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Invoices
            </h1>
            <p className="text-sm text-muted-foreground">
              Review, manage, and create sales invoices.
            </p>
          </div>
          <div className="flex gap-5">
            <Button
              asChild
              size="sm"
              variant="default"
              className="self-start rounded-md px-4 py-2 font-medium shadow-sm hover:shadow transition-all"
            >
              <Link to="/invoice/create">+ Create Invoice</Link>
            </Button>
            <Button
              asChild
              size="sm"
              variant="default"
              className="self-start rounded-md px-4 py-2 font-medium shadow-sm hover:shadow transition-all"
            >
              <Link to="/timeline">View Revenue</Link>
            </Button>
          </div>
        </div>

        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="sticky top-0 z-10 bg-muted/40 backdrop-blur">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[140px]">Invoice No.</TableHead>
                    <TableHead>Customer Name</TableHead>
                    <TableHead>Salesperson Name</TableHead>
                    <TableHead className="text-right">Total Amount</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {data && data.length > 0 ? (
                    data.map((invoice: Invoice) => (
                      <TableRow
                        key={invoice.invoice_no}
                        className="transition-colors hover:bg-muted/30"
                      >
                        <TableCell className="font-medium whitespace-nowrap">
                          {invoice.invoice_no}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {invoice.customer}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {invoice.salesperson}
                        </TableCell>
                        <TableCell className="text-right whitespace-nowrap">
                          {formatCurrency(invoice.item.total)}
                        </TableCell>
                        <TableCell className="max-w-[360px] truncate text-muted-foreground">
                          {invoice.notes}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="py-10 text-center text-sm text-muted-foreground"
                      >
                        No invoices found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
          <CardFooter className="flex items-center justify-center border-t bg-background/60 p-4">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (hasPrev) onPrev();
                    }}
                    aria-disabled={!hasPrev}
                  />
                </PaginationItem>

                {pages.map((p, idx) =>
                  p === "..." ? (
                    <PaginationItem key={`ellipsis-${idx}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={p}>
                      <PaginationLink
                        href="#"
                        isActive={p === currentPage}
                        onClick={(e) => {
                          e.preventDefault();
                          onClickPage(p as number);
                        }}
                        aria-label={`Go to page ${p}`}
                      >
                        {p}
                      </PaginationLink>
                    </PaginationItem>
                  )
                )}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (hasNext) onNext();
                    }}
                    aria-disabled={!hasNext}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default InvoiceList;
