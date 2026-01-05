import React, { useState } from "react";
import { Link } from "react-router-dom"; // Import Link from react-router-dom
import Sidebar from "./Sidebar";
import TpoHeader from "./TpoHeader"; // Import TpoHeader component

const TpoDashboard = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div style={styles.dashboardContainer}>
      <Sidebar />
      <div style={styles.mainContent}>
        {/* Header Section */}
        <TpoHeader />

        {/* Dashboard Title */}
        <h3 style={styles.sectionTitle}>Dashboard</h3>

        {/* Dashboard Cards */}
        <div style={styles.dashboardGrid}>
          {dashboardItems.map((item, index) => (
            <Link
              to={item.link} // Navigate to respective page
              key={index}
              style={{
                ...styles.dashboardItem,
                background: hoveredIndex === index ? "#E0E5EC" : "white",
                transform: hoveredIndex === index ? "scale(1.05)" : "scale(1)",
                boxShadow: hoveredIndex === index
                  ? "0 4px 8px rgba(0, 0, 0, 0.2)"
                  : "0 2px 4px rgba(0, 0, 0, 0.1)",
                textDecoration: "none", // Remove underline
                color: "inherit", // Maintain text color
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <i className={item.icon} style={styles.dashboardIcon}></i>
              <h4 style={styles.itemTitle}>{item.title}</h4>
              <p style={styles.itemDesc}>{item.description}</p>
            </Link>
          ))}
        </div>

       
      </div>
    </div>
  );
};

// Dashboard Items Data with links
const dashboardItems = [
  { title: "Registered Company", description: "Manage companies", icon: "fa fa-building", link: "/RegisteredCompanies" },
  { title: "Registered Students", description: "Manage students", icon: "fa fa-user-graduate", link: "/RegisteredStudents" },
  { title: "Volunteers", description: "Manage volunteers", icon: "fa fa-users", link: "/VolunteerPage" },
  { title: "Jobs", description: "PendingJobs", icon: "fa fa-tasks", link: "/PendingJobs" },
  { title: "Result", description: "Manage placement results", icon: "fa fa-chart-bar", link: "/AdminResults" },
  { title: "Updates", description: "Post updates", icon: "fa fa-bell", link: "/AdminUpdates" },
];

// Drive List Data
const driveList = [
  { title: "Data Analytics Pro", date: "March 15-20, 2024", location: "Tech Block", role: "Data Analyst" },
  { title: "Full Stack Developer Hiring", date: "April 5-10, 2024", location: "Main Hall", role: "Software Developer" },
];

// Styles
const styles = {
  dashboardContainer: {
    display: "flex",
  },
  mainContent: {
    marginLeft: "260px",
    padding: "20px",
    width: "100%",
    backgroundColor: "#F4F6F9",
    minHeight: "100vh",
    color: "#192A56",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    marginTop: "20px",
    color: "#192A56",
  },
  dashboardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  dashboardItem: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    transition: "background 0.3s ease, transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "pointer",
  },
  dashboardIcon: {
    fontSize: "40px",
    marginBottom: "10px",
    color: "#192A56",
  },
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    marginTop: "20px",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    fontWeight: "bold",
  },
  badgeOngoing: {
    backgroundColor: "#27AE60",
    color: "white",
    padding: "5px 10px",
    borderRadius: "5px",
  },
  driveItem: {
    background: "#E0E5EC",
    padding: "10px",
    borderRadius: "5px",
    marginTop: "10px",
    color: "#192A56",
  },
};

export default TpoDashboard;
