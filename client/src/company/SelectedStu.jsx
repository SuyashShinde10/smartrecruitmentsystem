import React, { useEffect, useState } from "react";
import axios from "axios";
import Layoutc from "../components/Layoutc/Layout";
import { useCompany } from "../context/CompanyContext";
import { CSVLink } from "react-csv";
import {
  FaEye,
  FaClipboardList,
  FaFileAlt,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaUserGraduate,
  FaDownload,
} from "react-icons/fa";

const ResultPopup = ({ result, closePopup }) => {
  if (!result) return null;
  const selectedStudents = result.selectedStudents || [];

  return (
    <div style={styles.popupOverlay}>
      <div style={styles.popup}>
        <h2>{result.companyName} - {result.jobTitle}</h2>
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>PR No</th>
              <th>Email</th>
              <th>Name</th>
              <th>Branch</th>
            </tr>
          </thead>
          <tbody>
            {selectedStudents.length > 0 ? (
              selectedStudents.map((student, idx) => (
                <tr key={idx}>
                  <td>{student.prNo}</td>
                  <td>{student.email}</td>
                  <td>{student.name}</td>
                  <td>{student.branch}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>No students selected yet.</td>
              </tr>
            )}
          </tbody>
        </table>

        <button className="btn btn-danger" onClick={closePopup}>Close</button>
      </div>
    </div>
  );
};

const ViewJobResults = () => {
  const { company } = useCompany();
  const [jobs, setJobs] = useState([]);
  const [selectedJobResult, setSelectedJobResult] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [allSelectedStudents, setAllSelectedStudents] = useState([]);

  useEffect(() => {
    const fetchApprovedJobs = async () => {
      try {
        const token = localStorage.getItem("token");
        const companyInfo = JSON.parse(localStorage.getItem("companyInfo"));

        const res = await axios.get("http://localhost:8080/api/approved-jobs", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.success && res.data.jobs) {
          const companyJobs = res.data.jobs.filter(
            (job) => job.companyId === companyInfo._id
          );
          const sortedJobs = companyJobs.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
          );
          setJobs(sortedJobs);
        }
      } catch (error) {
        console.error("Error fetching approved jobs:", error);
      }
    };

    if (company?._id) {
      fetchApprovedJobs();
    }
  }, [company]);

  const fetchJobResults = async (jobId) => {
    try {
      const token = localStorage.getItem("token");
      const companyInfo = JSON.parse(localStorage.getItem("companyInfo"));
      const res = await axios.get(`http://localhost:8080/api/results?companyId=${companyInfo._id}&jobId=${jobId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        const resultData = res.data.result || res.data.results?.[0];
        const selectedStudents = resultData?.selectedStudents || [];

        setSelectedJobResult({
          companyName: resultData.companyName,
          jobTitle: resultData.jobTitle,
          selectedStudents: selectedStudents,
        });

        setShowPopup(true);
      } else {
        alert("No results found for this job.");
      }
    } catch (error) {
      console.error("Error fetching job results:", error);
      alert("No result.");
    }
  };

  const fetchAllSelectedStudents = async () => {
    const token = localStorage.getItem("token");
    const companyInfo = JSON.parse(localStorage.getItem("companyInfo"));
    const allData = [];

    for (const job of jobs) {
      try {
        const res = await axios.get(`http://localhost:8080/api/results?companyId=${companyInfo._id}&jobId=${job.jobId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.success) {
          const resultData = res.data.result || res.data.results?.[0];
          const students = resultData?.selectedStudents || [];

          students.forEach((student) => {
            allData.push({
              JobTitle: job.jobTitle,
              CompanyName: companyInfo.name,
              PRNo: student.prNo,
              Name: student.name,
              Email: student.email,
              Branch: student.branch,
            });
          });
        }
      } catch (err) {
        console.warn("Skipping job due to error:", job.jobId);
      }
    }

    setAllSelectedStudents(allData);
  };

  useEffect(() => {
    if (jobs.length > 0) {
      fetchAllSelectedStudents();
    }
  }, [jobs]);

  return (
    <Layoutc title="Selectedstudents - Smart Campus Recruitment System">
      <div style={styles.banner}>
        <h1 style={styles.heading}>Selected Students</h1>
        <p style={styles.subheading}>View final results from TPO for the jobs posted</p>
      </div>

      <div style={styles.container}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={styles.heading}><FaClipboardList /> Jobs You've Posted and final result posted from TPO</h2>
          {allSelectedStudents.length > 0 && (
            <CSVLink data={allSelectedStudents} filename="all_selected_students.csv" className="btn btn-primary">
              <FaDownload /> Download All Selected Students
            </CSVLink>
          )}
        </div>

        <div style={styles.cards}>
          {jobs.map((job) => (
            <div key={job._id} style={styles.card}>
              <h3 style={styles.cardTitle}><FaFileAlt /> {job.jobTitle}</h3>
              <p><FaMapMarkerAlt /> <strong>Location:</strong> {job.location}</p>
              <p><FaRupeeSign /> <strong>Package:</strong> {job.package}</p>
              <p><FaClipboardList /> <strong>Requirements:</strong> {job.requirements || "N/A"}</p>
              <p><FaUserGraduate /> <strong>Eligible Branches:</strong> {job.eligibleBranches?.join(", ") || "N/A"}</p>

              <button
                onClick={() => fetchJobResults(job.jobId)}
                style={styles.viewButton}
              >
                <FaEye /> View Result
              </button>

              {/* CSV Download per Job */}
              <CSVLink
                filename={`${job.jobTitle}_selected_students.csv`}
                data={(allSelectedStudents || []).filter(s => s.JobTitle === job.jobTitle)}
                className="btn btn-outline-primary mt-2"
              >
                <FaDownload /> Download CSV
              </CSVLink>
            </div>
          ))}
        </div>

        {showPopup && selectedJobResult && (
          <ResultPopup result={selectedJobResult} closePopup={() => setShowPopup(false)} />
        )}
      </div>
    </Layoutc>
  );
};

// Styles
const styles = {
  banner: {
    textAlign: "center",
    padding: "100px 20px",
    color: "white",
    background: "linear-gradient(to right, #123b94, #1e3a8a)",
    borderRadius: "12px",
    margin: "20px",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.2)",
  },
  heading: { fontSize: "32px", fontWeight: "bold" },
  subheading: { fontSize: "18px", opacity: 0.9 },
  container: { padding: "30px" },
  cards: { display: "flex", flexWrap: "wrap", gap: "20px" },
  card: {
    border: "1px solid #ddd",
    padding: "20px",
    width: "300px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
  },
  cardTitle: { fontSize: "20px", fontWeight: "bold" },
  viewButton: {
    padding: "10px 20px",
    marginTop: "20px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },
  popupOverlay: {
    position: "fixed", top: "0", left: "0", width: "100%", height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center",
    alignItems: "center", zIndex: "1000"
  },
  popup: {
    backgroundColor: "white", padding: "20px", borderRadius: "10px",
    width: "80%", maxHeight: "80%", overflowY: "auto", position: "relative"
  },
};

export default ViewJobResults;
 //new slctd 