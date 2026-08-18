import { createBrowserRouter, RouterProvider } from "react-router-dom";

createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "about", element: <About /> },
      { path: "products", element: <Products /> },
      { path: "products/:productId", element: <ProductDetail /> },
    ],
  },
]);

export default function App() {
  return <div>Hello JSD!</div>;
}
