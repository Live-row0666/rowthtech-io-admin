import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const RoleBasedRoute = ({ requiredRole = "ADMIN" }) => {
  const { user, isAuthenticated } = useSelector((state) => state.global);

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If user doesn't have the required role, redirect to blog (or show access denied)
  if (user?.role !== requiredRole && user?.role !== requiredRole.toLowerCase()) {
    return <Navigate to="/seo-blogs" replace />;
  }

  return <Outlet />;
};

export default RoleBasedRoute;
