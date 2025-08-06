import { createBrowserRouter } from "react-router";
import Layout from '../pages/layouts/Layout'
import Home from '../pages/Dashboard'
import Create from '../pages/Books';
import Dashboard from "../pages/Dashboard";
import Books from "../pages/Books";
import Members from "../pages/Members";
import Borrowings from "../pages/Borrowings";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
        { path: "/Dashboard", element: <Dashboard /> },
        { path: "/Books", element: <Books /> },
        {path: "/Members", element: <Members/> },
        {path: "/Borrowings", element: <Borrowings/>},
        {path: "/Reports", element: <Reports/>},
        {path: "/Settings", element: <Settings/>}

    ],
  },
]);

const root = document.getElementById("root");

export default router;
