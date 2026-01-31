import React from "react";
import Navbar from "../layout/Navbar";
import Footer from "../layout/Footer";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const Applayout = () => {
  const { user, loading } = useSelector((s) => s.auth);
  if (loading) return null;
  

  return (
    <>
      {user && <Navbar />}
      <Box
        component="main"
        sx={{ minHeight: "calc(100vh - 120px)" }}
      >
        <Outlet />
      </Box>

      <Footer/>
    </>
  );
};

export default  Applayout;
