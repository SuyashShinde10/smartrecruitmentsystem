
import React, { useState, useContext, useEffect } from "react";
import Swal from "sweetalert2";

import { useNavigate, useLocation } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css"; // Import FontAwesome styles
import { useAuth } from "../context/auth";


const Sidebar = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [auth, setAuth] = useAuth();

  useEffect(() => {
    const data = localStorage.getItem("auth");
    if (data && (!auth || !auth.token)) {
      const parsed = JSON.parse(data);
      setAuth(parsed);
    }
  }, []);
  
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
  


  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>Smart Recruitment</h2>
      <ul style={styles.menu}>
        {menuItems.map((item, index) => (
          <li
            key={index}
            onClick={() => navigate(item.link)}
            style={{
              ...styles.menuItem,
              backgroundColor:
                location.pathname === item.link
                  ? "#2C3E94"
                  : hoveredIndex === index
                  ? "#4054B2"
                  : "transparent",
              transform: hoveredIndex === index ? "scale(1.05)" : "scale(1)", // Scale effect
              boxShadow:
                hoveredIndex === index
                  ? "0 4px 8px rgba(255, 255, 255, 0.2)"
                  : "none", // Shadow effect
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <i className={`fas ${item.icon}`} style={styles.icon}></i>
            <span>{item.title}</span>
          </li>
        ))}
      </ul>

      {/* Logout Button */}
      <div
        style={styles.logoutButton}
        onClick={handleLogout} // Logout functionality
      >
        <i className="fas fa-sign-out-alt" style={styles.icon}></i>
        <span>Logout</span>
      </div>
    </div>
  );
};

// Sidebar Menu Items with Font Awesome Icons
const menuItems = [
  { title: "Dashboard", link: "/TpoDash", icon: "fa-home" },
  { title: "Registered Company", link: "/RegisteredCompanies", icon: "fa-building" },
  { title: "Registered Students", link: "/RegisteredStudents", icon: "fa-user-graduate" },
  { title: "Volunteers", link: "/VolunteerPage", icon: "fa-users" },
  { title: "Updates", link: "/AdminUpdates", icon: "fa-bell" },
  { title: "Jobs", link: "/PendingJobs", icon: "fa-tasks" },
  { title: "Result", link: "/AdminResults", icon: "fa-chart-bar" },
];

// Sidebar CSS
const styles = {
  sidebar: {
    position: "fixed",
    left: "0",
    top: "0",
    width: "250px",
    height: "100%",
    backgroundColor: "#192A56",
    padding: "20px",
    color: "#FFFFFF",
  },
  title: {
    fontSize: "20px",
    textAlign: "center",
    marginBottom: "20px",
    fontWeight: "bold",
  },
  menu: {
    listStyle: "none",
    padding: "0",
  },
  menuItem: {
    margin: "15px 0",
    padding: "10px",
    borderRadius: "8px",
    transition: "background 0.3s ease, transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  icon: {
    fontSize: "18px",
  },
  logoutButton: {
    marginTop: "20px",
    padding: "10px",
    borderRadius: "8px",
    backgroundColor: "#E74C3C", // Red color for logout
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    transition: "background 0.3s ease",
  },
};

export default Sidebar;
