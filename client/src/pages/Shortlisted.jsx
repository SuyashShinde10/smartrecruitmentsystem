import React, { useState, useEffect } from "react";
import axios from "axios";
import Layoutc from "../components/Layout/Layout";
import { FaBuilding, FaBriefcase, FaMoneyBillWave, FaCalendarAlt, FaUser, FaEnvelope, FaCodeBranch, FaGraduationCap, FaPercentage, FaUniversity, FaFileAlt } from "react-icons/fa";

// Modal Component
const Modal = ({ applications, onClose }) => {
  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString();

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modalContent}>
        <button onClick={onClose} style={styles.closeButton}>X</button>
        <h3>Applications</h3>
        <table style={styles.table}>
          <thead>
            <tr>
              <th><FaUser /> Student Name</th>
              <th><FaEnvelope /> Email</th>
              <th><FaCodeBranch /> Branch</th>
              <th><FaGraduationCap /> Year</th>
              <th><FaPercentage /> 10th</th>
              <th><FaPercentage /> 12th</th>
              <th><FaUniversity /> CGPI</th>
              <th><FaBuilding /> Company</th>
              <th><FaBriefcase /> Job Title</th>
              
              <th><FaFileAlt /> Resume</th>
              <th><FaCalendarAlt /> Applied On</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app._id}>
                <td>{app.studentName}</td>
                <td>{app.studentEmail}</td>
                <td>{app.studentBranch}</td>
                <td>{app.studentAcademicYear}</td>
                <td>{app.marks10th}%</td>
                <td>{app.marks12th}%</td>
                <td>{app.cgpi}</td>
                <td>{app.companyName}</td>
                <td>{app.jobTitle}</td>
                {/* Added Salary Field */}
                <td>
                  <a
                    href={`http://localhost:8080/${app.resumeUrl.replace(/\\/g, "/")}`}
                    target="_blank"
                    rel="noreferrer"
                    style={styles.resumeLink}
                  >
                    📄 Resume
                  </a>
                </td>
                <td>{formatDate(app.createdAt)}
              </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Shortlisted = () => {
  const [approvedJobs, setApprovedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalApplications, setModalApplications] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  
  const [hoveredJobCard, setHoveredJobCard] = useState(null); // Track hovered job card
  const [hoveredButton, setHoveredButton] = useState(null); // Track hovered button

  useEffect(() => {
    const fetchApprovedJobs = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/approved-jobs", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (res.data.success && res.data.jobs) {

             // Filter out jobs older than 1 year
          const oneYearAgo = new Date();
          oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

          const filteredJobs = res.data.jobs.filter((job) => {
            const jobDate = new Date(job.createdAt);
            return jobDate > oneYearAgo;
          });

          const sortedJobs = res.data.jobs.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          setApprovedJobs(sortedJobs);
        }
      } catch (error) {
        console.error("Error fetching approved jobs:", error);
      }
    };

    fetchApprovedJobs();
  }, []);

  const fetchApplicationsForJob = async (jobId) => {
    if (!jobId) return;
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `http://localhost:8080/api/filteredApplications/${jobId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      if (res.data.success && res.data.data) {
        setModalApplications(res.data.data);
      } else {
        setModalApplications([]);
      }
    } catch (error) {
      console.error("Error fetching filtered applications:", error);
      setModalApplications([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewClick = (jobId) => {
    fetchApplicationsForJob(jobId);
    setShowModal(true);
  };

 

  return (
    <Layoutc title="ShortListed - Smart Campus Recruitment System">
      <div style={styles.banner}>
        <h1 style={styles.heading}>Shortlisted Applicants</h1>
        <p style={styles.subheading}>Congratulations,check your name in below list and All the best for drive</p>
      </div>

      <div style={styles.jobCardsContainer}>
        {approvedJobs.map((job) => (
          <div
            key={job._id}
            style={{
              ...styles.jobCard,
              ...(hoveredJobCard === job._id ? styles.jobCardHover : {}),
            }}
            onMouseEnter={() => setHoveredJobCard(job._id)}
            onMouseLeave={() => setHoveredJobCard(null)}
          >
            <h4><FaBriefcase /> Job Position: {job.jobTitle}</h4> {/* Job Position heading */}
  <p><FaBuilding /> Company: {job.companyName}</p> {/* Company heading */}
            <button
              onClick={() => handleViewClick(job._id)}
              style={{
                ...styles.viewButton,
                ...(hoveredButton === job._id ? styles.viewButtonHover : {}),
              }}
              onMouseEnter={() => setHoveredButton(job._id)}
              onMouseLeave={() => setHoveredButton(null)}
            >
              View Applications
            </button>
          </div>
        ))}
      </div>

      {showModal && <Modal applications={modalApplications} onClose={() => setShowModal(false)} />}
    </Layoutc>
  );
};

const styles = {
    // Banner Styles
    banner: {
      textAlign: "center",
      padding: "100px 20px",
      color: "white",
      background: "linear-gradient(to right, #123b94, #1e3a8a)",
      borderRadius: "12px",
      margin: "20px",
      boxShadow: "0 6px 20px rgba(0, 0, 0, 0.2)",
    },
    heading: {
      fontSize: "36px",
      fontWeight: "bold",
      marginBottom: "10px",
    },
    subheading: {
      fontSize: "18px",
      opacity: 0.9,
    },
    // Modal Styles
    modalOverlay: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
    },
    modalContent: {
      backgroundColor: "white",
      padding: "20px",
      borderRadius: "8px",
      width: "80%",
      maxHeight: "80%",
      overflowY: "auto",
      position: "relative",
    },
    closeButton: {
      background: "transparent",
      border: "none",
      fontSize: "20px",
      cursor: "pointer",
      position: "absolute",
      top: "10px",
      right: "10px",
      color: "#123b94",
    },
    // Job Cards Styles
    jobCardsContainer: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "space-between",
      marginTop: "20px",
    },
    jobCard: {
      width: "30%",
      background: "#f5f5f5",
      padding: "15px",
      borderRadius: "8px",
      marginBottom: "20px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      textAlign: "center",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",  // Add transition for smooth hover effect
    },
    jobCardHover: {
      transform: "scale(1.05)", // Slightly scale up on hover
      boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)", // Add stronger box-shadow on hover
    },
    viewButton: {
      padding: "10px 20px",
      backgroundColor: "#123b94",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
      fontSize: "16px",
      marginTop: "10px",
      transition: "background-color 0.3s ease", // Transition for hover effect
    },
    viewButtonHover: {
      backgroundColor: "#1e3a8a", // Darker blue on hover
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "20px",
    },
    tableHeader: {
      backgroundColor: "#f1f1f1",
      padding: "12px",
      textAlign: "left",
      fontSize: "16px",
    },
    tableRow: {
      borderBottom: "1px solid #ddd",
    },
    tableData: {
      padding: "8px",
    },
    resumeLink: {
      color: "#007bff",
      textDecoration: "none",
      fontWeight: "bold",
    }
   
};

export default Shortlisted;
