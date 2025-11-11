import { useForm } from "react-hook-form";
import { useAddInvoice, useAddProductSold } from "../../api/mutations";
import type { AddInvoicePayload } from "../../api/interfaces";
import { formatDateYMD } from "@/utils/formatDate";
import { useNavigate } from "react-router-dom";

const useCreateInvoice = () => {
  const navigate = useNavigate();
  const form = useForm<AddInvoicePayload>({
    defaultValues: {
      invoice_no: "",
      date: "",
      customer: "",
      salesperson: "",
      payment_type: "debit",
      notes: "",
      product: "",
      quantity: 0,
    },
  });

  const createInvoiceMutation = useAddInvoice();
  const createProductSoldMutation = useAddProductSold();

  const handleSubmitForm = form.handleSubmit(async (values) => {
    const invoicePayload: AddInvoicePayload = {
      invoice_no: values.invoice_no,
      date: formatDateYMD(values.date ?? new Date()),
      customer: values.customer,
      salesperson: values.salesperson,
      payment_type: values.payment_type,
      notes: values.notes || "-",
    };

    try {
      await createInvoiceMutation.mutateAsync(invoicePayload);
      if (values.product && values.quantity) {
        await createProductSoldMutation.mutateAsync({
          invoice_no: values.invoice_no,
          item: values.product,
          quantity: Number(values.quantity),
        });
      }

      navigate('/');

      form.reset({
        invoice_no: "",
        date: null,
        customer: "",
        salesperson: "",
        payment_type: "debit",
        notes: "",
        product: "",
        quantity: 1,
      });
    } catch (e) {
      console.error(e);
    }
  });
  return {
    form,
    isCreating:
      createInvoiceMutation.isPending || createProductSoldMutation.isPending,
    handleSubmitForm,
  };
};

export default useCreateInvoice;
