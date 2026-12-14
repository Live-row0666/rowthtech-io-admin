import React, { useState } from "react";
import { useMediaQuery } from "@mui/material";
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
const Layout = () => {
  const isNonMobile = useMediaQuery("(min-width: 600px)");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user: authUser } = useSelector((state) => state.global);

  // Use authenticated user from Redux — no external query needed
  const userData = authUser || {};

  return (
    <div className="row mx-0 px-0 d-flex flex-row">
      <div className="px-0" style={{ minHeight: "100vh", width: "14.3%" }}>
        <Sidebar
          user={userData}
          isNonMobile={isNonMobile}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      </div>
      <div style={{ width: "85.7%" }}>
        <div className="row">
          <div
            className="col-12 "
            style={{ height: "100vh", overflowY: "hidden" }}
          >
            {/* <Navbar
              user={userData}
              isSidebarOpen={isSidebarOpen}
              setIsSidebarOpen={setIsSidebarOpen}
            /> */}
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
