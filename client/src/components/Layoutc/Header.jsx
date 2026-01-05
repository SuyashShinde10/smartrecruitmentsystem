import React, { useState,useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaSignInAlt,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../../context/auth";
import './OffCanvasNav.css'; 
import Swal from "sweetalert2";

const Header = () => {
  const [auth, setAuth] = useAuth();
  const navigate = useNavigate();
  const [isNavOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem("auth");
    if (data) {
      const parsed = JSON.parse(data);
      setAuth(parsed);
    }
  }, []);
  // Logout Handler
  /*const handleLogout = () => {
    setAuth({ user: null, token: "" });
    localStorage.removeItem("auth");
    navigate("/login");
  };*/
  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, logout",
    }).then((result) => {
      if (result.isConfirmed) {
        setAuth({ user: null, token: "" });
        localStorage.removeItem("auth");
        navigate("/login");
  
        Swal.fire({
          title: "Logged out!",
          text: "You have been logged out successfully.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };
  

  return (
    <>
      {/* Top Navbar */}
      <nav
        className="navbar navbar-expand-lg shadow"
        style={{
          background: "linear-gradient(to right, #0044cc, rgb(5, 59, 141))",
          padding: "15px 8px",
          minHeight: "70px",
        }}
      >
        <div className="container-fluid">
          {/* ☰ Button */}
          <button className="btn text-white me-2" onClick={() => setNavOpen(true)}>
            <FaBars size={24} />
          </button>

          {/* Brand */}
          <Link
            to="/"
            className="navbar-brand fw-bold text-white"
            style={{ fontSize: "1.3rem" }}
          >
            🎓 SMART CAMPUS RECRUITMENT
          </Link>

          {/* Right Side Auth Info */}
          <div className="d-flex ms-auto">
            {!auth?.user ? (
              <NavLink to="/login" className="nav-link text-white d-flex align-items-center gap-2">
                <FaSignInAlt /> Login
              </NavLink>
            ) : (
              <NavLink to="/CompanyProfile" className="nav-link text-white d-flex align-items-center gap-2">
                <FaUserCircle /> {auth.user.companyName || "Profile"}
              </NavLink>
            )}
          </div>
        </div>
      </nav>

      {/* OffCanvas Sidebar */}
      <div className={`offcanvas offcanvas-start ${isNavOpen ? "show" : ""}`} tabIndex="-1" style={{ width: "260px", backgroundColor: "#121212", color: "white" }}>
        <div className="offcanvas-header bg-dark text-white">
          <h5 className="offcanvas-title">Company Dashboard</h5>
          <button className="btn text-white" onClick={() => setNavOpen(false)}>
            <FaTimes size={22} />
          </button>
        </div>

        {/* Sidebar Links */}
        <div className="offcanvas-body">
          <ul className="list-group list-group-flush">
            <li className="list-group-item bg-dark">
              <NavLink to="/companyHome" className="text-white text-decoration-none d-flex align-items-center gap-2">
                Dashboard
              </NavLink>
            </li>
            <li className="list-group-item bg-dark">
              <NavLink to="/CompanyProfile" className="text-white text-decoration-none d-flex align-items-center gap-2">
                Company Profile
              </NavLink>
            </li>
            <li className="list-group-item bg-dark">
              <NavLink to="/PostJob" className="text-white text-decoration-none d-flex align-items-center gap-2">
                Post Job
              </NavLink>
            </li>
            <li className="list-group-item bg-dark">
              <NavLink to="/ViewApplicationPage" className="text-white text-decoration-none d-flex align-items-center gap-2">
                View Applications
              </NavLink>
            </li>
            <li className="list-group-item bg-dark">
              <NavLink to="/SelectedStu" className="text-white text-decoration-none d-flex align-items-center gap-2">
                Selected Student
              </NavLink>
            </li>
            <li className="list-group-item bg-dark">
              <NavLink to="/Notice" className="text-white text-decoration-none d-flex align-items-center gap-2">
                Notice
              </NavLink>
            </li>
            <li className="list-group-item bg-dark">
              <NavLink to="/CompanyResult" className="text-white text-decoration-none d-flex align-items-center gap-2">
               Result
              </NavLink>
            </li>
            <li className="list-group-item bg-dark">
              <button className="btn btn-danger w-100 d-flex align-items-center justify-content-center gap-2" onClick={handleLogout}>
                <FaSignOutAlt /> Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;
