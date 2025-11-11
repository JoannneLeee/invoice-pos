import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AddInvoicePayload, AddProductSoldPayload } from "./interfaces";
import {
  createInvoiceList,
  createProductSold,
} from "@/services/Invoice.service";

export const useAddInvoice = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: AddInvoicePayload) => createInvoiceList(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoice-list"] });
    },
  });
};

export const useAddProductSold = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: AddProductSoldPayload) => createProductSold(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["invoice-list"] });
    },
  });
};
