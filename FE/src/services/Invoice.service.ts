import type { AddInvoicePayload, AddProductSoldPayload } from "@/pages/Invoice/api/interfaces";
import { type GetPaginationTypeProps } from "../utils/getPagination";
import axios from "axios";

const BERoute = "http://localhost:3000";

const featureAPIRoute = BERoute + "/invoice";
const productsSoldRoute = BERoute + "/product-sold"

export const getInvoiceList = async ({pagination}: GetPaginationTypeProps) => {
  const response = await axios.get(featureAPIRoute, {
    params: {
      limit: pagination.limit,
      offset: pagination.offset
    },
  });
  return response.data;
};

export const createInvoiceList = async(payload: AddInvoicePayload) => {
  const res = await axios.post(featureAPIRoute, payload);
  return res.data;
}

export const createProductSold = async(payload: AddProductSoldPayload) => {
  const res = await axios.post(productsSoldRoute, payload);
  return res.data;
}