import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Root from "./../pages/Root"
import Products from './../pages/Products';
import ProductDetails from './../pages/ProductDetails';
import Installation from './../pages/Installation';
import PageNotFound from "../components/pageNotFound";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        loader: () => fetch("/data.json"),
        element: <Home />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/products/:id",
        element: <ProductDetails />,
      },
      {
        path: "/installation",
        element: <Installation />,
      },
      {
        path: "*",
        element: <PageNotFound />,
      },
    ],
  },
]);
