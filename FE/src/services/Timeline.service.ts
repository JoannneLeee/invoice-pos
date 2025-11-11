import axios from "axios";

const BERoute = "http://localhost:3000";
const featureAPIRoute = BERoute + "/graph";

export const getTimeline = async (period: string) => {
  const response = await axios.get(featureAPIRoute, {
    params: {
      period,
    },
  });
  return response.data;
};
