export interface Invoice {
  invoice_no: number;
  customer: string;
  salesperson: string;
  item: Item;
  notes: string;
}

export interface Item {
  total: number;
  name: string;
  picture: string;
  price: number;
  quantity: number;
}

export interface AddInvoicePayload {
  invoice_no: string;
  date: string;
  customer: string;
  salesperson: string;
  payment_type: string;
  notes?: string;
  quantity?: number;
  product?: string;
}

export interface AddProductSoldPayload {
  item?: string;
  invoice_no: string;
  quantity: number;
}

export interface GetProductParams {
    limit: number;
    offset?: number;
    search?: string; 
}
