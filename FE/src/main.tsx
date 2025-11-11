import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import InvoiceList from "./pages/Invoice/index.tsx";
import { QueryClientProvider } from "@tanstack/react-query";

import { QueryClient } from "@tanstack/react-query";
import CreateInvoice from "./pages/Invoice/CreateInvoice/index.tsx";
import Timeline from "./pages/Timeline/index.tsx";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <InvoiceList />,
  },
  {
    path: "/invoice/create",
    element: <CreateInvoice />,
  },
  {
    path: "/timeline",
    element: <Timeline />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
  </QueryClientProvider>
);
