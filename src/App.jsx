import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Template from "./components/Template";
import CartProducts from "./components/CartProducts";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Template />
    },
    {
      path: "/cart",
      element: <CartProducts />
    },
  ]);

  return (
      <RouterProvider router={router} />
  );
}

export default App;
