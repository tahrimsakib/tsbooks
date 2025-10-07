import React from "react";
import { createBrowserRouter } from "react-router";
import About from "../Pages/About";
import Home from "../Pages/Home";
import Layout from "../Layout/Layout";
import Errorpage from "../Pages/Errorpage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    errorElement: <Errorpage></Errorpage>,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: "/about",
        Component: About,
      },
    ],
  },
]);
