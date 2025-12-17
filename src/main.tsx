import "@/tailwind.css";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import ProductsList from "./pages/products-list";

const router = createBrowserRouter([
  {
    path: "/",
    Component: ProductsList,
  },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router} />
);
