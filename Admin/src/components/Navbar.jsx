import React from "react";
import { FaBell } from "react-icons/fa";
import FlexBetween from "../components/FlexBetween";
import { AppBar, IconButton, Toolbar } from "@mui/material";
import { MdMenuOpen } from "react-icons/md";


const Navbar = ({ user, isSidebarOpen, setIsSidebarOpen }) => {
  return (
    <AppBar
     
      className="py-2"
      sx={{
        position: "static",
        background: "white",
        boxShadow: "rgba(0, 0, 0, 0.15) 2.4px 2.4px 3.2px",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }} className="">
        <FlexBetween>
          <FlexBetween>
            <div className="mt-1">
              <MdMenuOpen className="text-black fs-2" style={{ cursor: "pointer" }} onClick={() => setIsSidebarOpen(!isSidebarOpen)}/>
            </div>
          </FlexBetween>
        </FlexBetween>

        <FlexBetween>
          <IconButton>
            <FaBell className="text-dark" />
          </IconButton>
        </FlexBetween>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
