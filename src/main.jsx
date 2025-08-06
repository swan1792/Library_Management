import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ReactDOM from 'react-dom/client'
import './index.css'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";

import router from './routes/index.jsx'


ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);
