import React from "react";
import NabBar from "./NabBar";
import { Outlet } from "react-router";
import Footer from "./Footer";

function Body() {
  return (
    <div>
      <NabBar />

      <Outlet />

      <Footer />
    </div>
  );
}

export default Body;
