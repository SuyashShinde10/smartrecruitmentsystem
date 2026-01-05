import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaBuilding, FaBriefcase, FaMoneyBillWave, FaCalendarAlt, FaFileDownload } from "react-icons/fa";
import Sidebar from "./Sidebar";
import TpoHeader from "./TpoHeader";

const PlacementResults = () => {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedDrive, setSelectedDrive] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const fetchDrives = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:8080/api/drives");
        if (!res.data || !Array.isArray(res.data)) {
          throw new Error("Failed to fetch placement drives.");
        }
        setDrives(res.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
      } catch (err) {
        console.error("Error fetching placement drives:", err);
        setError("Failed to load placement results. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchDrives();
  }, []);

  const handleViewResult = (drive) => {
    setSelectedDrive(drive);
  };

  const closePopup = () => {
    setSelectedDrive(null);
  };

  const downloadCSV = (students, filename = "placement_results.csv") => {
    if (!students || students.length === 0) return;

    const header = ["PR No", "Email", "Name", "Branch"];
    const rows = students.map(s => [s.prNo, s.email, s.name, s.branch]);

    const csvContent =
      [header, ...rows]
        .map(e => e.map(cell => `"${cell}"`).join(","))
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadAllResults = () => {
    const allStudents = [];

    drives.forEach(drive => {
      if (Array.isArray(drive.selectedStudents)) {
        drive.selectedStudents.forEach(student => {
          allStudents.push({
            companyName: drive.companyName,
            jobTitle: drive.jobTitle,
            ...student
          });
        });
      }
    });

    if (allStudents.length === 0) {
      alert("No student results available for download.");
      return;
    }

    const header = ["Company", "Job Title", "PR No", "Email", "Name", "Branch"];
    const rows = allStudents.map(s =>
      [s.companyName, s.jobTitle, s.prNo, s.email, s.name, s.branch]
    );

    const csvContent =
      [header, ...rows]
        .map(e => e.map(cell => `"${cell}"`).join(","))
        .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "All_Placement_Results.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={styles.dashboardContainer}>
      <div style={styles.sidebar}>
        <Sidebar />
      </div>

      <div style={styles.mainContent}>
        <div style={styles.header}>
          <TpoHeader />
        </div>

        <div className="container">
          <h1 style={styles.h1}>Results Posted by Companies</h1>

          <div className="text-end mb-3">
            <button className="btn btn-success" onClick={downloadAllResults}>
              <FaFileDownload /> Export All Results
            </button>
          </div>

          {loading ? (
            <p className="text-center" style={styles.loading}>Loading placement drives...</p>
          ) : error ? (
            <p className="text-center text-danger" style={styles.error}>{error}</p>
          ) : drives.length > 0 ? (
            <div className="row">
              {drives.map((drive, index) => (
                <div key={drive._id} className="col-md-4 mb-4" style={styles.cardWrapper}>
                  <div
                    className="card shadow job-card"
                    style={hoveredCard === index ? { ...styles.card, ...styles.cardHover } : styles.card}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="card-body" style={styles.cardBody}>
                      <h5 className="card-title" style={styles.companyName}>
                        <FaBuilding /> {drive.companyName}
                      </h5>
                      <p><FaBriefcase /> <strong>Job:</strong> {drive.jobTitle}</p>
                      <p><FaMoneyBillWave /> <strong>Package:</strong> {drive.package}</p>
                      <p className="text-muted" style={{ fontSize: "14px" }}>
                        <FaCalendarAlt /> <strong>Posted on:</strong> {new Date(drive.createdAt).toLocaleDateString()}
                      </p>
                      <div className="d-flex justify-content-between">
                        <button className="btn btn-primary" onClick={() => handleViewResult(drive)}>
                          View Result
                        </button>
                        <button
                          className="btn btn-outline-success"
                          onClick={() => downloadCSV(drive.selectedStudents, `${drive.companyName}_results.csv`)}
                        >
                          <FaFileDownload /> CSV
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center" style={styles.noResults}>No placement results available yet.</p>
          )}

          {/* Popup Section */}
          {selectedDrive && (
            <div style={styles.popupOverlay}>
              <div style={styles.popup}>
                <h2>{selectedDrive.companyName} - {selectedDrive.jobTitle}</h2>
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>Academic Year</th>
                      <th>Email</th>
                      <th>Name</th>
                      <th>Branch</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedDrive.selectedStudents.map((student, idx) => (
                      <tr key={idx}>
                        <td>{student.prNo}</td>
                        <td>{student.email}</td>
                        <td>{student.name}</td>
                        <td>{student.branch}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="d-flex justify-content-between">
                  <button className="btn btn-danger" onClick={closePopup}>Close</button>
                  <button
                    className="btn btn-success"
                    onClick={() => downloadCSV(selectedDrive.selectedStudents, `${selectedDrive.companyName}_results.csv`)}
                  >
                    <FaFileDownload /> Download CSV
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Style definitions (unchanged)
const styles = {
  dashboardContainer: {
    display: "flex",
    height: "100vh",
  },
  sidebar: {
    width: "250px",
    backgroundColor: "#f8f9fa",
    padding: "20px",
    boxShadow: "2px 0 10px rgba(0, 0, 0, 0.1)",
  },
  mainContent: {
    flex: 1,
    padding: "20px",
    backgroundColor: "#fff",
  },
  header: {
    marginBottom: "20px",
  },
  h1: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "20px",
    textAlign: "center",
  },
  loading: {
    fontSize: "18px",
    color: "#2980b9",
    marginTop: "20px",
  },
  error: {
    fontSize: "18px",
    color: "#e74c3c",
  },
  cardWrapper: {
    padding: "10px",
  },
  card: {
    borderRadius: "8px",
    transition: "all 0.3s",
  },
  cardHover: {
    transform: "scale(1.05)",
    boxShadow: "0 10px 20px rgba(0, 0, 0, 0.15)",
  },
  cardBody: {
    padding: "20px",
  },
  companyName: {
    fontSize: "18px",
    fontWeight: "600",
  },
  noResults: {
    textAlign: "center",
    color: "#7f8c8d",
  },
  popupOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  popup: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "8px",
    maxWidth: "800px",
    width: "100%",
  },
};

export default PlacementResults;
