import React from "react";
import Layoutc from "../components/Layoutc/Layout";
import { useAuth } from "../context/auth";
import { Link } from "react-router-dom";

const CompanyHome = () => {
  const [auth] = useAuth();

  const actions = [
    { title: "Post Job", description: "Create new job listings for candidates", icon: "📄", path: "/PostJob" },
    { title: "View Applications", description: "Review submitted applications", icon: "🏢", path: "/ViewApplicationPage" },
    { title: "Selected Students", description: "Qualified students", icon: "👥", path: "/SelectedStu" },
    { title: "Notice", description: "Post announcements and updates", icon: "🔔", path: "/Notice" },
   
  ];

  return (
    <Layoutc title={"Company Dashboard - Smart Campus"}>
      {/* Header */}
      <header style={{
        textAlign: "center",
        padding: "100px 20px",
        color: "white",
        background: "linear-gradient(to right, rgb(18, 59, 148), #1e3a8a)",
        borderRadius: "8px",
        margin: "20px"
      }}>
        <h1 style={{ fontSize: "28px", fontWeight: "bold" }}>Company Dashboard</h1>
        <p style={{ fontSize: "18px" }}>Manage your recruitment process efficiently</p>
      </header>

      {/* Action Cards */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "20px",
        padding: "40px",
      }}>
        {actions.map((action, index) => (
          <Link to={action.path} key={index} style={{ textDecoration: "none", color: "black" }}>
            <div style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
              textAlign: "center",
              transition: "transform 0.3s ease",
              cursor: "pointer",
            }}
              onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
              onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
            >
              <div style={{ fontSize: "36px" }}>{action.icon}</div>
              <h2 style={{ fontSize: "20px", fontWeight: "600", marginTop: "10px" }}>{action.title}</h2>
              <p style={{ color: "#6b7280", fontSize: "14px" }}>{action.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </Layoutc>
  );
};

export default CompanyHome;
