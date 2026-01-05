import React, { useState } from "react";
import { Link } from "react-router-dom";
import VolunteerHeader from "./VolunteerHeader";
import Footer from "./Footer";

const VolunteerHome = () => {
  const actions = [
    {
      title: "My Profile",
      description: "View and update your volunteer profile",
      icon: "👤",
      path: "/VolunteerProfile",
    },
    {
      title: "Task List",
      description: "Check your assigned tasks and deadlines",
      icon: "📝",
      path: "/TaskList",
    },

    {
      title: "Notice",
      description: "Stay updated with latest alerts",
      icon: "🔔",
      path: "/VolunteerNotice",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <div style={{ flex: 1 }}>
        <VolunteerHeader />

        {/* Banner */}
        <div style={styles.banner}>
          <h1 style={styles.bannerTitle}>Volunteer Dashboard</h1>
          <p style={styles.bannerDesc}>
            Manage your tasks and campus responsibilities
          </p>
        </div>

        {/* Action Cards */}
        <div style={styles.cardContainer}>
          {actions.map((action, index) => (
            <Link
              to={action.path}
              key={index}
              style={{ textDecoration: "none", color: "black" }}
            >
              <div
                style={styles.card}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 6px 30px rgba(0, 0, 0, 0.15)";
                  e.currentTarget.style.backgroundColor = "#f9fafb";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
                  e.currentTarget.style.backgroundColor = "white";
                }}
              >
                <div style={styles.icon}>{action.icon}</div>
                <h2 style={styles.cardTitle}>{action.title}</h2>
                <p style={styles.cardDesc}>{action.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

const styles = {
  banner: {
    textAlign: "center",
    padding: "100px 20px",
    color: "white",
    background: "linear-gradient(to right, rgb(18, 59, 148), #1e3a8a)",
    borderRadius: "8px",
    margin: "20px",
  },
  bannerTitle: {
    fontSize: "28px",
    fontWeight: "bold",
  },
  bannerDesc: {
    fontSize: "18px",
    marginTop: "10px",
  },
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "40px 20px",
  },
  card: {
    backgroundColor: "white",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    transition: "all 0.3s ease-in-out",
    cursor: "pointer",
    border: "1px solid #e5e7eb",
  },
  icon: {
    fontSize: "36px",
  },
  cardTitle: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1e3a8a",
    marginTop: "12px",
  },
  cardDesc: {
    color: "#4b5563",
    fontSize: "15px",
    marginTop: "8px",
  },
};

export default VolunteerHome;
