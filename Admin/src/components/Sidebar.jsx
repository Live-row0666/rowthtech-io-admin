import { Box, IconButton, List, ListItem, ListItemText, Typography } from "@mui/material";
import { ChevronLeft } from "@mui/icons-material";
import { FaPersonBreastfeeding } from "react-icons/fa6";
import { IoIosLogOut } from "react-icons/io";
import { MdBook, MdQuestionAnswer, MdWork } from "react-icons/md";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../state";
import FlexBetween from "./FlexBetween";
import logo from "../Assets/image.png";
import CategoryIcon from "@mui/icons-material/Category";
import { BiSolidOffer } from "react-icons/bi";
import { GiDuration } from "react-icons/gi";
import { FaUserEdit } from "react-icons/fa";

const Sidebar = ({ user, drawerWidth, isSidebarOpen, setIsSidebarOpen, isNonMobile }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user: authUser } = useSelector((state) => state.global);

  const handelRoutes = (route) => {
    if (route === "/login") {
      // Handle logout
      dispatch(logout());
      navigate("/login");
    } else {
      navigate(route);
    }
  };
  // Check if user has admin role
  const isAdmin = authUser?.role === "ADMIN" || authUser?.role === "admin";

  return (
    <Box
      component="nav"
      style={{
        boxShadow: "rgba(0, 0, 0, 0.15) 2.4px 2.4px 3.2px",
        minHeight: "100vh",
        width: drawerWidth, // Apply the width dynamically
        flexShrink: 0, // Fix the sidebar's position in the layout
      }}
    >
      <Box mx="2rem">
        <FlexBetween>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            gap="0.5rem"
            className="mt-4 pb-3"
          >
            <Typography variant="h4" fontWeight="bold">
              <Box
                component="img"
                alt="profile"
                src={logo}
                width="100%"
                sx={{ objectFit: "cover" }}
              />
            </Typography>
          </Box>
          {!isNonMobile && (
            <IconButton onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <ChevronLeft />
            </IconButton>
          )}
        </FlexBetween>

      </Box>
      <List className="mt-2">
        {/* Blog - Available to all users */}
        {/* <ListItem
          button
          onClick={() => handelRoutes("/blog")}
          style={{ backgroundColor: location.pathname === "/blog" ? "rgb(249, 160, 4)" : "", color: location.pathname === "/blog" ? "white" : "Black" }}
        >
          <FaPersonBreastfeeding className="me-3 fs-5" />
          <ListItemText primary="Blog" />
        </ListItem> */}

        {/* SEO Blogs - Available to all users */}
        <ListItem
          button
          onClick={() => handelRoutes("/seo-blogs")}
          style={{ backgroundColor: location.pathname === "/seo-blogs" || location.pathname.startsWith("/seo-blog") ? "rgb(249, 160, 4)" : "", color: location.pathname === "/seo-blogs" || location.pathname.startsWith("/seo-blog") ? "white" : "Black" }}
        >
          <MdBook className="me-3 fs-5" />
          <ListItemText primary="Blogs" />
        </ListItem>

        {/* Category - Available to all users */}
        <ListItem
          button
          onClick={() => handelRoutes("/category")}
          style={{ backgroundColor: location.pathname === "/category" ? "rgb(249, 160, 4)" : "", color: location.pathname === "/category" ? "white" : "Black" }}
        >
          <CategoryIcon className="me-3 fs-5" />
          <ListItemText primary="Category" />
        </ListItem>

        {/* Authors */}
        <ListItem
          button
          onClick={() => handelRoutes("/authors")}
          style={{ backgroundColor: location.pathname === "/authors" ? "rgb(249, 160, 4)" : "", color: location.pathname === "/authors" ? "white" : "Black" }}
        >
          <FaUserEdit className="me-3 fs-5" />
          <ListItemText primary="Authors" />
        </ListItem>

        {/* Cost Estimation - Only for ADMIN users */}
        {isAdmin && (
          <ListItem
            button
            onClick={() => handelRoutes("/cost-estimation")}
            style={{ backgroundColor: location.pathname === "/cost-estimation" ? "rgb(249, 160, 4)" : "", color: location.pathname === "/cost-estimation" ? "white" : "Black" }}
          >
            <GiDuration className="me-3 fs-5" />
            <ListItemText primary="Cost Estimation" />
          </ListItem>
        )}

        {/* Offers - Only for ADMIN users */}
        {isAdmin && (
          <ListItem
            button
            onClick={() => handelRoutes("/offers")}
            style={{ backgroundColor: location.pathname === "/offers" ? "rgb(249, 160, 4)" : "", color: location.pathname === "/offers" ? "white" : "Black" }}
          >
            <BiSolidOffer className="me-3 fs-5" />
            <ListItemText primary="Offers" />
          </ListItem>
        )}

        {/* FAQs */}
        <ListItem
          button
          onClick={() => handelRoutes("/faqs")}
          style={{ backgroundColor: location.pathname === "/faqs" ? "rgb(249, 160, 4)" : "", color: location.pathname === "/faqs" ? "white" : "Black" }}
        >
          <MdQuestionAnswer className="me-3 fs-5" />
          <ListItemText primary="FAQs" />
        </ListItem>

        {/* Projects */}
        <ListItem
          button
          onClick={() => handelRoutes("/casestudy")}
          style={{ backgroundColor: location.pathname === "/casestudy" || location.pathname.startsWith("/casestudy") ? "rgb(249, 160, 4)" : "", color: location.pathname === "/casestudy" || location.pathname.startsWith("/casestudy") ? "white" : "Black" }}
        >
          <MdWork className="me-3 fs-5" />
          <ListItemText primary="CaseStudy" />
        </ListItem>

        {/* Logout */}
        <ListItem
          button
          onClick={() => handelRoutes("/login")}
          style={{ backgroundColor: location.pathname === "/login" ? "rgb(249, 160, 4)" : "" }}
        >
          <IoIosLogOut className="me-3 fs-5" />
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </Box>
  );
};

export default Sidebar;
