import React from "react";
import { Link } from "react-router-dom";
import { FaUser, FaTasks, FaBell, FaCalendarCheck } from "react-icons/fa";

const VolunteerSidebar = ({ isOpen }) => {
  const sidebarStyle = {
    width: isOpen ? "240px" : "0",
    overflowX: "hidden",
    transition: "width 0.4s ease",
    backgroundColor: "#0f172a", // new deep navy color
    height: "100vh",
    position: "fixed",
    top: "0",
    left: "0",
    padding: isOpen ? "20px 15px" : "0",
    color: "white",
    zIndex: "1000",
    boxShadow: isOpen ? "3px 0 10px rgba(0, 0, 0, 0.3)" : "none",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
  };

  const linkStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "14px 16px",
    color: "white",
    textDecoration: "none",
    fontSize: "17px",
    fontWeight: "500",
    borderRadius: "8px",
    marginBottom: "12px",
    transition: "background 0.3s ease, transform 0.2s ease",
  };

  const iconStyle = {
    fontSize: "18px",
    minWidth: "24px",
    textAlign: "center",
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.backgroundColor = "#1e293b"; // deep blue-gray
    e.currentTarget.style.transform = "translateX(4px)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.backgroundColor = "transparent";
    e.currentTarget.style.transform = "translateX(0)";
  };

  return (
    <div style={sidebarStyle}>
      {isOpen && (
        <>
          <Link
            to="/volunteer-profile"
            style={linkStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <FaUser style={iconStyle} /> Profile
          </Link>
          <Link
            to="/volunteer/tasks"
            style={linkStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <FaTasks style={iconStyle} /> Task List
          </Link>
          <Link
            to="/volunteer/drives"
            style={linkStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <FaCalendarCheck style={iconStyle} /> Manage Drives
          </Link>
          <Link
            to="/volunteer/notifications"
            style={linkStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <FaBell style={iconStyle} /> Notifications
          </Link>
        </>
      )}
    </div>
  );
};

export default VolunteerSidebar;
