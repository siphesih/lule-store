// routes.js
import Home from "../HomePage";
import Products from "../AfterLoginUser/products";
import LuxuryCartPage from "../AfterLoginUser/cart";

const routes = [
  { path: "/", element: <Home /> },
  { path: "/Products", element: <Products /> },
  { path: "/Cart", element: <LuxuryCartPage /> },
];

export default routes;
