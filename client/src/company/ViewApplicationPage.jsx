import React, { useEffect, useState } from "react";
import axios from "axios";
import Layoutc from "../components/Layoutc/Layout";
import Swal from 'sweetalert2';

import { useCompany } from "../context/CompanyContext";
import {
  FaEye,
  FaTimes,
  FaGraduationCap,
  FaBuilding,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaClipboardList,
  FaFilter,
  FaPaperPlane,
  FaFileAlt,
  FaUserGraduate,
 
  FaUserCircle,
} from "react-icons/fa";

const ViewApplications = () => {
  const { company } = useCompany();
  const [jobs, setJobs] = useState([]);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [applications, setApplications] = useState([]);
  const [filterYear, setFilterYear] = useState("");
  const [filterBranch, setFilterBranch] = useState([]);  // Array instead of string

  const [filterMarks, setFilterMarks] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [applicationsSent, setApplicationsSent] = useState(false);
  const [sentStatus, setSentStatus] = useState({});

  // Define all branches here
  const branches = ["MCA", "IT", "CS", "Mechanical"];

  // Filtered applications for modal view
  const filteredApplications = applications.filter((app) => {
    const applicationDate = new Date(app.createdAt);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const meetsYear = !filterYear || app.studentAcademicYear === filterYear;
    //const meetsBranch = !filterBranch || app.studentBranch === filterBranch;
    const meetsBranch = filterBranch.length === 0 || filterBranch.includes(app.studentBranch);

    let meetsMarks = true;
    const cgpi = parseFloat(app.cgpi);
    if (!isNaN(cgpi)) {
      if (filterMarks === "below60") {
        meetsMarks = cgpi < 6.0;
      } else if (filterMarks === "above60") {
        meetsMarks = cgpi >= 6.0;
      }
    }

    return meetsYear && meetsBranch && meetsMarks && applicationDate >= thirtyDaysAgo;
  });

  // Fetch whether applications have been sent per job
  const fetchSentStatus = async (jobs) => {
    try {
      const statusMap = {};
      for (const job of jobs) {
        const res = await axios.get(`http://localhost:8080/api/checkSent/${job._id}`);
        statusMap[job._id] = res.data.sent;
      }
      setSentStatus(statusMap);
    } catch (error) {
      console.error("Error fetching sent status:", error);
    }
  };

  // Fetch approved jobs posted by this company
  useEffect(() => {
    const fetchApprovedJobs = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/approved-jobs", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });

        if (res.data.success && res.data.jobs) {
          const companyJobs = res.data.jobs.filter((job) => job.companyId === company._id);
          const sortedJobs = companyJobs.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          setJobs(sortedJobs);
          fetchSentStatus(sortedJobs);
        }
      } catch (error) {
        console.error("Error fetching approved jobs:", error);
      }
    };

    if (company?._id) {
      fetchApprovedJobs();
    }
  }, [company]);

  // Fetch applications for selected job
  const fetchApplications = async (job) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `http://localhost:8080/api/jobApplications/${job._id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data.success && res.data.applications) {
        setApplications(res.data.applications);
        setSelectedJobId(job._id);
        setApplicationsSent(false);
        // Reset filters on new fetch
        setFilterYear("");
        setFilterBranch("");
        setFilterMarks("");
      }
    } catch (error) {
      console.error("Error fetching applications:", error);
      //alert("🚨 No applications");
      Swal.fire({
        icon: 'error',
        title: 'Attention',
        text: 'No applications have been submitted at this time.',
        confirmButtonColor: '#3085d6',
      });
      
      
    }
  };

  const handleSendFilteredApplications = () => {
    if (!filteredApplications || filteredApplications.length === 0) {
      //alert("⚠️ No filtered applications to save.");
      Swal.fire({
        icon: 'warning',
        title: 'Warning',
        text: 'No filtered applications to save.',
        confirmButtonColor: '#f39c12',
      });
      return;
    }

    setShowConfirmModal(true);
  };

 

const confirmAndSave = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.post(
      "http://localhost:8080/api/saveFilteredApplications",
      {
        jobId: selectedJobId,
        filteredApplications,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (res.data.success) {
      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: '✅ Filtered applications saved successfully!',
        confirmButtonColor: '#3085d6',
      });
      setApplicationsSent(true);
      setSentStatus((prev) => ({ ...prev, [selectedJobId]: true }));
    } else {
      Swal.fire({
        icon: 'warning',
        title: 'Failed!',
        text: '⚠️ Failed to save filtered applications.',
        confirmButtonColor: '#f0ad4e',
      });
    }

    setShowConfirmModal(false);
  } catch (error) {
    console.error("Error saving filtered applications:", error);
    Swal.fire({
      icon: 'error',
      title: 'Error!',
      text: '🚨 Error occurred while saving applications.',
      confirmButtonColor: '#d33',
    });
    setShowConfirmModal(false);
  }
};


  return (
    <Layoutc title="ViewApplication - Smart Campus Recruitment System">
      <div style={styles.banner}>
        <h1 style={styles.heading}>View Applications</h1>
        <p style={styles.subheading}>View applications of students for approved jobs</p>
      </div>

      <div style={styles.container}>
        <h2 style={styles.heading}>
          <FaClipboardList /> Jobs You've Posted and approved by TPO
        </h2>

        <div style={styles.cards}>
          {jobs.map((job) => {
            // Count applications for this job
            const jobApplicationsCount =
              selectedJobId === job._id ? applications.length : null;

            return (
              <div key={job._id} style={styles.card}>
                <h3 style={styles.cardTitle}>
                  <FaFileAlt /> {job.jobTitle}
                </h3>
                <p>
                  <FaMapMarkerAlt /> <strong>Location:</strong> {job.location}
                </p>
                <p>
                  <FaRupeeSign /> <strong>Package:</strong> {job.package}
                </p>
               

                <p>
                  <FaClipboardList /> <strong>Requirements:</strong>{" "}
                  {job.requirements || "N/A"}
                </p>
              
                <p>
                  <FaBuilding /> <strong>Eligible Branches:</strong>{" "}
                  {job.eligibleBranches.join(", ") || "N/A"}
                </p>
                <p style={{ color: '#f87171' }}>
  <strong>Deadline:</strong>{" "}
  {new Date(job.deadline).toLocaleDateString("en-GB")}
</p>


                {/* Show application status on card */}
                {sentStatus[job._id] ? (
                  <p
                    style={{
                      color: "#22c55e",
                      fontWeight: "bold",
                      marginTop: "10px",
                    }}
                  >
                    ✅ Applications sent
                  </p>
                ) : selectedJobId === job._id && applications.length === 0 ? (
                  <p
                    style={{
                      color: "#ef4444",
                      fontWeight: "bold",
                      marginTop: "10px",
                    }}
                  >
                    ⚠️ No applications received
                  </p>
                ) : null}

                <button
                  onClick={() => fetchApplications(job)}
                  style={styles.viewButton}
                >
                  <FaEye /> View Applications
                </button>
              </div>
            );
          })}
        </div>

        {selectedJobId && (
          <div style={styles.modalOverlay}>
            <div style={styles.modalContent}>
              <button
                onClick={() => setSelectedJobId(null)}
                style={styles.closeButton}
              >
                <FaTimes />
              </button>
              <h3 style={{ marginBottom: "20px" }}>
                <FaUserGraduate /> Applications for Selected Job
              </h3>

              <div
                style={{ display: "flex", gap: "20px", marginBottom: "20px" }}
              >
                <select
                  onChange={(e) => setFilterYear(e.target.value)}
                  value={filterYear}
                  style={styles.select}
                >
                  <option value="">Filter by Year</option>
                  <option value="2023">2023</option>
                  <option value="2024">2024</option>
                  <option value="2025">2025</option>
                </select>

                <select
  multiple
  onChange={(e) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(
      (option) => option.value
    );
    setFilterBranch(selectedOptions);
  }}
  value={filterBranch}
  style={styles.select}
>
  {branches.map((branch, idx) => (
    <option key={idx} value={branch}>
      {branch}
    </option>
  ))}
</select>


                <select
                  onChange={(e) => setFilterMarks(e.target.value)}
                  value={filterMarks}
                  style={styles.select}
                >
                  <option value="">Filter by Aggregate</option>
                  <option value="above60">Above or Equal 60%</option>
                  <option value="below60">Below 60%</option>
                </select>
              </div>

              {applications.length === 0 ? (
                <p>No applications yet.</p>
              ) : (
                <>
                  <table style={styles.table}>
                    <thead>
                      <tr>
                        <th>
                          <FaUserCircle /> Name
                        </th>
                        <th>Email</th>
                        <th>Branch</th>
                        <th>Year</th>
                        <th>10th</th>
                        <th>12th</th>
                        <th>CGPI</th>
                        <th>Resume</th>
                        <th>Applied On</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredApplications.map((app) => (
                        <tr key={app._id} style={styles.tableRow}>
                          <td>{app.studentName}</td>
                          <td>{app.studentEmail}</td>
                          <td>{app.studentBranch}</td>
                          <td>{app.studentAcademicYear}</td>
                          <td>{app.marks10th || "N/A"}</td>
                          <td>{app.marks12th || "N/A"}</td>
                          <td>{app.cgpi || "N/A"}</td>
                          <td>
                            {app.resumeUrl ? (
                              <a
                                href={`http://localhost:8080/${app.resumeUrl.replace(
                                  /\\/g,
                                  "/"
                                )}`}
                                target="_blank"
                                rel="noreferrer"
                                style={{
                                  color: "#2563eb",
                                  textDecoration: "underline",
                                }}
                              >
                                📄 Resume
                              </a>
                            ) : (
                              "N/A"
                            )}
                          </td>
                          <td>{new Date(app.createdAt).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <button
                    onClick={handleSendFilteredApplications}
                    disabled={filteredApplications.length === 0 || sentStatus[selectedJobId]}
                    style={{
                      marginTop: "20px",
                      backgroundColor:
                        filteredApplications.length === 0 || sentStatus[selectedJobId]
                          ? "#ccc"
                          : "#22c55e",
                      color: "#fff",
                      padding: "10px 20px",
                      borderRadius: "8px",
                      cursor:
                        filteredApplications.length === 0 || sentStatus[selectedJobId]
                          ? "not-allowed"
                          : "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <FaPaperPlane /> Send Filtered Applications
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {showConfirmModal && (
          <div style={styles.modalOverlay}>
            <div style={styles.modalContent}>
              <button
                onClick={() => setShowConfirmModal(false)}
                style={styles.closeButton}
              >
                <FaTimes />
              </button>
              <h3>📋 Confirm Sending Filtered Applications</h3>
              <p>
                You're about to save the following {filteredApplications.length}{" "}
                applications:
              </p>
              <ul
                style={{
                  marginTop: "10px",
                  maxHeight: "300px",
                  overflowY: "auto",
                }}
              >
                {filteredApplications.map((app) => (
                  <li key={app._id}>
                    {app.studentName} - {app.studentEmail}
                  </li>
                ))}
              </ul>
              <button
                onClick={confirmAndSave}
                style={{
                  backgroundColor: "#22c55e",
                  color: "white",
                  padding: "10px 20px",
                  marginTop: "20px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        )}
      </div>
    </Layoutc>
  );
};

const styles = {
  container: { padding: "40px" },
  heading: { fontSize: "28px", fontWeight: "bold", marginBottom: "20px" },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
  },
  banner: {
    textAlign: "center",
    padding: "100px 20px",
    color: "white",
    background: "linear-gradient(to right, #123b94, #1e3a8a)",
    borderRadius: "12px",
    margin: "20px",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.2)",
  },
  subheading: { fontSize: "18px", opacity: 0.9 },
  card: {
    border: "1px solid #ccc",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    background: "#f9f9f9",
  },
  cardTitle: { fontSize: "20px", fontWeight: "600", marginBottom: "10px", color: "#1e3a8a" },
  viewButton: {
    padding: "10px",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "90%",
    maxWidth: "1000px",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: "10px",
    right: "15px",
    fontSize: "28px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    color: "#333",
  },
  select: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    backgroundColor: "#fff",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },
  tableRow: { borderBottom: "1px solid #ddd" },
  td: { padding: "12px", textAlign: "left" },
};

export default ViewApplications;  