// components/Routes/TpoRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const TpoRoute = () => {
  const auth = localStorage.getItem("auth"); // Adjust based on your actual auth logic
  const user = auth ? JSON.parse(auth) : null;

  return user?.role === "4" ? <Outlet /> : <Navigate to="/login" />;
};

export default TpoRoute;
