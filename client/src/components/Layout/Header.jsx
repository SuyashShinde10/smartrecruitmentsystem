import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import './OffCanvasNav.css';  // Adjust path accordingly
import Swal from "sweetalert2";

import {
  FaBars,
  FaTimes,
  FaHome,
  FaBriefcase,
  FaFileAlt,
  FaBook,
  FaNewspaper,
  FaUserPlus,
  FaSignInAlt,
  FaChartLine,
  FaUserCircle,
  FaSignOutAlt,
  FaCheckCircle,
} from "react-icons/fa";
import { useAuth } from "../../context/auth";

const Header = () => {
  const [auth, setAuth] = useAuth();
  const navigate = useNavigate();
  const [isNavOpen, setNavOpen] = useState(false);

  // Logout Handler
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
  
  // Redirect to User Dashboard Page Handler
const handleProfileClick = () => {
  navigate(`/dashboard/user`); // Directly navigate to the user dashboard
};

  return (
    <>
      {/* Top Navbar */}
      <nav
        className="navbar navbar-expand-lg shadow"
        style={{
          background: "linear-gradient(to right, #0044cc,rgb(5, 59, 141))",
          padding: "8px",
        }}
      >
        <div className="container-fluid">
          {/* ☰ Button for OffCanvas Sidebar */}
          <button
            className="btn text-white me-2"
            type="button"
            onClick={() => setNavOpen(true)}
          >
            <FaBars size={24} />
          </button>

          {/* Brand Logo */}
          <Link
            to="/"
            className="navbar-brand fw-bold text-white"
            style={{
              fontSize: "1.3rem",
              transition: "all 0.3s ease-in-out",
            }}
          >
            🎓 SMART CAMPUS RECRUITMENT
          </Link>

          {/* Right Side Profile and Auth Links */}
          <div className="d-flex ms-auto">
            {/* Authentication Links */}
            {!auth?.user ? (
              <>
                <NavLink
                  to="/login"
                  className="nav-link text-white"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  <FaSignInAlt /> Login
                </NavLink>
              </>
            ) : (
              <>
                {/* Profile Dropdown */}
                <div className="nav-item dropdown">
                  <button
                    className="nav-link dropdown-toggle text-white"
                    id="profileDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                    onClick={handleProfileClick} // Handle profile redirection on click
                  >
                    <FaUserCircle /> {auth.user.name || "Profile"}
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <NavLink
                        className="dropdown-item"
                        to={`/dashboard/${auth?.user?.role === 1 ? "admin" : "user"}`}
                      >
                        Dashboard
                      </NavLink>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        <FaSignOutAlt /> Logout
                      </button>
                    </li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* OffCanvas Sidebar */}
      <div
        className={`offcanvas offcanvas-start ${isNavOpen ? "show" : ""}`}
        tabIndex="-1"
        id="offcanvasSidebar"
        style={{ width: "250px", transition: "0.3s" }}
      >
        <div className="offcanvas-header bg-primary text-white">
          <h5 className="offcanvas-title">🎓 SCR 🎓</h5>
          <button
            type="button"
            className="btn text-white"
            onClick={() => setNavOpen(false)}
          >
            <FaTimes size={22} />
          </button>
        </div>

        {/* Sidebar Navigation Links */}
        <div className="offcanvas-body">
          <ul className="list-group list-group-flush">
            {/* Always visible Home link */}
            <li className="list-group-item">
              <NavLink
                to="/"
                className="text-dark text-decoration-none d-flex align-items-center gap-2"
                onClick={() => setNavOpen(false)}
              >
                <FaHome /> Home
              </NavLink>
            </li>

            {/* Only render these links if the user is logged in */}
            {auth?.user && (
              <>
                <li className="list-group-item">
                  <NavLink
                    to="/Joblistings"
                    className="text-dark text-decoration-none d-flex align-items-center gap-2"
                    onClick={() => setNavOpen(false)}
                  >
                    <FaBriefcase /> Job Listings
                  </NavLink>
                </li>
                <li className="list-group-item">
                  <NavLink
                    to="/resume-maker"
                    className="text-dark text-decoration-none d-flex align-items-center gap-2"
                    onClick={() => setNavOpen(false)}
                  >
                    <FaFileAlt /> Resume Maker
                  </NavLink>
                </li>
                <li className="list-group-item">
                  <NavLink
                    to="/test"
                    className="text-dark text-decoration-none d-flex align-items-center gap-2"
                    onClick={() => setNavOpen(false)}
                  >
                    <FaBook /> Practice Tests
                  </NavLink>
                </li>
                <li className="list-group-item">
                  <NavLink
                    to="/updates"
                    className="text-dark text-decoration-none d-flex align-items-center gap-2"
                    onClick={() => setNavOpen(false)}
                  >
                    <FaNewspaper /> Updates
                  </NavLink>
                 

                </li>

                <li className="list-group-item">
  <NavLink
    to="/Shortlisted"
    className="text-dark text-decoration-none d-flex align-items-center gap-2"
    onClick={() => setNavOpen(false)}
  >
    <FaCheckCircle /> Shortlisted Applications
  </NavLink>
</li>
                <li className="list-group-item">
                  <NavLink
                    to="/Results"
                    className="text-dark text-decoration-none d-flex align-items-center gap-2"
                    onClick={() => setNavOpen(false)}
                  >
                    <FaChartLine /> View Result
                  </NavLink>
                </li>
              </>
            )}

            {/* Authentication Links */}
            {!auth?.user ? (
              <>
                <li className="list-group-item">
                  <NavLink
                    to="/login"
                    className="text-dark text-decoration-none d-flex align-items-center gap-2"
                    onClick={() => setNavOpen(false)}
                  >
                    <FaSignInAlt /> Login
                  </NavLink>
                </li>
              </>
            ) : (
              <>
                <li className="list-group-item">
                  <NavLink
                    to={`/dashboard/${auth?.user?.role === 1 ? "admin" : "user"}`}
                    className="text-dark text-decoration-none d-flex align-items-center gap-2"
                    onClick={() => setNavOpen(false)}
                  >
                    <FaUserCircle /> Dashboard
                  </NavLink>
                </li>
                <li className="list-group-item">
                  <button
                    className="btn btn-danger w-100 d-flex align-items-center justify-content-center gap-2"
                    onClick={handleLogout}
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </>
  );
};

export default Header;
