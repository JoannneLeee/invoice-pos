import { format } from "date-fns";

export const formatDateYMD = (d: string) => format(d, "yyyy-MM-dd");