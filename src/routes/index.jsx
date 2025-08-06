import { createBrowserRouter } from "react-router";
import Layout from '../layouts/Layout';
import Home from '../pages/Home';
import Create from '../pages/Create';
import About from '../pages/About';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "", element: <Home /> },
      { path: "/Create", element: <Create /> },
      { path: "/About", element: <About /> },
    ],
  },
]);

const root = document.getElementById("root");

export default router;
