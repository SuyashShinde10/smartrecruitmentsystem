import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";
import TpoHeader from "./TpoHeader";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser, faEnvelope, faCodeBranch, faGraduationCap,
  faPercentage, faUniversity, faFileAlt, faBuilding,
  faBriefcase, faCalendarAlt, faDownload
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { CSVLink } from "react-csv";
import jsPDF from "jspdf";
import "jspdf-autotable";

const AdminResults = () => {
  const [approvedJobs, setApprovedJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState("");
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchApprovedJobs = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/approved-jobs", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        if (res.data.success && res.data.jobs) {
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

  useEffect(() => {
    const fetchFilteredApplications = async () => {
      if (!selectedJobId) return;
      setLoading(true);
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `http://localhost:8080/api/filteredApplications/${selectedJobId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (res.data.success && res.data.data) {
          setApplications(res.data.data);
        } else {
          setApplications([]);
        }
      } catch (error) {
        console.error("Error fetching filtered applications:", error);
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredApplications();
  }, [selectedJobId]);

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString();

  const downloadPDF = () => {
    const doc = new jsPDF();
    const tableColumn = [
      "Student Name", "Email", "Branch", "Year",
      "10th %", "12th %", "CGPI", "Company",
      "Job Title", "Applied On"
    ];
    const tableRows = [];

    applications.forEach((app) => {
      const rowData = [
        app.studentName, app.studentEmail, app.studentBranch,
        app.studentAcademicYear, app.marks10th, app.marks12th,
        app.cgpi, app.companyName, app.jobTitle,
        formatDate(app.createdAt)
      ];
      tableRows.push(rowData);
    });

    doc.text("Filtered Applications", 14, 10);
    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });
    doc.save("filtered_applications.pdf");
  };

  const csvData = applications.map((app) => ({
    "Student Name": app.studentName,
    Email: app.studentEmail,
    Branch: app.studentBranch,
    Year: app.studentAcademicYear,
    "10th %": app.marks10th,
    "12th %": app.marks12th,
    CGPI: app.cgpi,
    Company: app.companyName,
    "Job Title": app.jobTitle,
    "Applied On": formatDate(app.createdAt),
  }));

  return (
    <div style={styles.dashboardContainer}>
      <div style={styles.sidebar}><Sidebar /></div>
      <div style={styles.mainContent}>
        <div style={styles.header}><TpoHeader /></div>

        <div style={styles.mainSection}>
          <h1 style={styles.pageTitle}>Filtered Applications for Approved Jobs</h1>

          <div style={styles.selectContainer}>
            <div style={styles.selectAndButton}>
              <div style={styles.selectWrapper}>
                <label style={styles.selectLabel}>Select Approved Job</label>
                <select
                  style={styles.select}
                  value={selectedJobId}
                  onChange={(e) => setSelectedJobId(e.target.value)}
                >
                  <option value="">-- Select a Job --</option>
                  {approvedJobs.map((job) => (
                    <option key={job._id} value={job._id}>
                      {job.jobTitle} - {job.companyName}
                    </option>
                  ))}
                </select>
              </div>

              <div style={styles.buttonWrapper}>
                <button
                  style={styles.viewResultButton}
                  onClick={() => navigate("/ViewResult")}
                >
                  View Results
                </button>
              </div>
            </div>
          </div>

          {applications.length > 0 && (
            <div style={styles.downloadButtons}>
              <CSVLink data={csvData} filename={"filtered_applications.csv"} style={styles.downloadBtn}>
                <FontAwesomeIcon icon={faDownload} /> Download CSV
              </CSVLink>
             
            </div>
          )}

          {loading ? (
            <div style={styles.loadingText}>Loading applications...</div>
          ) : selectedJobId && applications.length === 0 ? (
            <div style={styles.noApplicationsText}>
              No applications found for the selected job.
            </div>
          ) : selectedJobId && applications.length > 0 ? (
            <div style={styles.tableContainer}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th><FontAwesomeIcon icon={faUser} /> Student Name</th>
                    <th><FontAwesomeIcon icon={faEnvelope} /> Email</th>
                    <th><FontAwesomeIcon icon={faCodeBranch} /> Branch</th>
                    <th><FontAwesomeIcon icon={faGraduationCap} /> Year</th>
                    <th><FontAwesomeIcon icon={faPercentage} /> 10th</th>
                    <th><FontAwesomeIcon icon={faPercentage} /> 12th</th>
                    <th><FontAwesomeIcon icon={faUniversity} /> CGPI</th>
                    <th><FontAwesomeIcon icon={faBuilding} /> Company</th>
                    <th><FontAwesomeIcon icon={faBriefcase} /> Job Title</th>
                    <th><FontAwesomeIcon icon={faFileAlt} /> Resume</th>
                    <th><FontAwesomeIcon icon={faCalendarAlt} /> Applied On</th>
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
                      <td>{formatDate(app.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

const styles = {
  dashboardContainer: { display: "flex" },
  sidebar: { width: "260px" },
  mainContent: {
    flex: 1,
    padding: "20px",
    backgroundColor: "#f7f9fb",
    color: "#2c3e50",
    minHeight: "100vh",
  },
  header: {
    backgroundColor: "#fff",
    padding: "10px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
  },
  mainSection: { marginTop: "20px" },
  pageTitle: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "20px",
  },
  selectContainer: { marginBottom: "20px" },
  selectLabel: {
    display: "block",
    marginBottom: "8px",
    fontSize: "16px",
    fontWeight: "500",
  },
  select: {
    width: "100%",
    maxWidth: "400px",
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  loadingText: {
    fontSize: "18px",
    fontWeight: "500",
    color: "#2980b9",
    marginTop: "20px",
  },
  noApplicationsText: {
    fontSize: "18px",
    color: "#7f8c8d",
    textAlign: "center",
    marginTop: "30px",
  },
  tableContainer: {
    overflowX: "auto",
    marginTop: "30px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.05)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
  },
  resumeLink: {
    color: "#2563eb",
    textDecoration: "underline",
  },
  selectAndButton: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: "10px",
  },
  selectWrapper: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  buttonWrapper: {
    marginLeft: "20px",
  },
  viewResultButton: {
    padding: "10px 20px",
    backgroundColor: "#3498db",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
    height: "45px",
  },
  downloadButtons: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  downloadBtn: {
    padding: "10px 15px",
    backgroundColor: "#2ecc71",
    color: "#fff",
    borderRadius: "5px",
    textDecoration: "none",
    fontSize: "14px",
    border: "none",
    cursor: "pointer",
  },
};

// Inject table styling globally
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  table thead tr {
    background-color: #2980b9;
    color: white;
  }
  table th, table td {
    padding: 12px 15px;
    text-align: left;
    border-bottom: 1px solid #ecf0f1;
    font-size: 14px;
  }
  table tbody tr:hover {
    background-color: #f1f1f1;
  }
`;
document.head.appendChild(styleSheet);

export default AdminResults;
