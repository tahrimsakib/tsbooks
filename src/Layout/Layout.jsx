import React from "react";
import Navbar from "../componenet/Navbar";
import { Outlet } from "react-router";
import Footer from "../componenet/Footer";

const Layout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Layout;
