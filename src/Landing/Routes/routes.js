// routes.js
import Home from "../HomePage";
import Products from "../AfterLoginUser/products";

const routes = [
  { path: "/", element: <Home /> },
  { path: "/shop", element: <Products /> },
];

export default routes;
