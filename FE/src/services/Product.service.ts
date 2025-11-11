import type { GetProductParams } from "@/pages/Invoice/api/interfaces";
import axios from "axios";

const BERoute = "http://localhost:3000";
const featureAPIRoute = BERoute + "/product";

export const getProductList = async ({
  limit,
  offset = 0,
  search,
}: GetProductParams) => {
  const response = await axios.get(featureAPIRoute, {
    params: {
      limit,
      offset,
      search,
    },
  });
  return response.data;
};
