import React, { useState, useEffect } from "react";
import axios from "axios";
import Layoutc from "../components/Layout/Layout";
import { FaBuilding, FaBriefcase, FaMoneyBillWave ,FaCalendarAlt} from "react-icons/fa";
import { useCompany } from "../context/CompanyContext";

// Popup for displaying student results
const ResultPopup = ({ result, closePopup }) => {
  return (
    <div style={styles.popupOverlay}>
      <div style={styles.popup}>
        <h2>{result.companyName} - {result.jobTitle}</h2>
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
            {result.selectedStudents.map((student, idx) => (
              <tr key={idx}>
                <td>{student.prNo}</td>
                <td>{student.email}</td>
                <td>{student.name}</td>
                <td>{student.branch}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="btn btn-danger" onClick={closePopup}>Close</button>
      </div>
    </div>
  );
};

const SelectedStudents = () => {
  const [drives, setDrives] = useState([]);
  const [selectedDriveId, setSelectedDriveId] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedResult, setSelectedResult] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedDrive, setSelectedDrive] = useState(null);
 

  const { company } = useCompany();
  const companyId = company ? company.id : "123";  // Assuming company context provides company ID dynamically
  const jobId = "456"; // Ideally, this should be dynamic (if needed).

  // Fetch result data from API based on companyId and jobId
  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      try {
        /*const res = await axios.get(
          `http://localhost:8080/api/results?companyId=${companyId}&jobId=${jobId}`*/
          const res = await axios.get("http://localhost:8080/api/results"
        );

        if (res.data.results) {
          const groupedResults = groupResultsByCompanyAndJob(res.data.results);
          setResults(groupedResults);
        } else {
          setResults([]); // In case there's no data
        }
      } catch (error) {
        setError("Error fetching students data. Please try again later.");
        console.error("Error fetching students:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [companyId, jobId]);

  const groupResultsByCompanyAndJob = (results) => {
    const grouped = [];
    results.forEach((result) => {
      const existingIndex = grouped.findIndex(
        (group) => group.companyId === result.companyId && group.jobId === result.jobId
      );
      if (existingIndex === -1) {
        grouped.push({
          ...result,
          selectedStudents: result.selectedStudents,
        });
      } else {
        grouped[existingIndex].selectedStudents.push(...result.selectedStudents);
      }
    });
     // Sort the results by `createdAt` in descending order
  grouped.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return grouped;
    return grouped;
  };

  const handleViewResult = (result) => {
    setSelectedResult(result);
   
  };

  const closePopup = () => {
    setSelectedResult(null);
  };

  // Fetch placement drives
  useEffect(() => {
    const fetchDrives = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/drives");
        if (!res.ok) throw new Error("Failed to fetch drives");

        const data = await res.json();
        if (Array.isArray(data)) {
          setDrives(data.sort((a, b) => new Date(b.deadline) - new Date(a.deadline)));
        } else {
          throw new Error("Fetched data is not an array");
        }
      } catch (err) {
        console.error("Error fetching placement drives:", err);
        setError("Failed to load placement results. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchDrives();
  }, []);

  const toggleView = (driveId) => {
    setSelectedDriveId(selectedDriveId === driveId ? null : driveId);
  };

  return (
    <Layoutc title="Results - Smart Campus Recruitment System">
      <div style={styles.banner}>
        <h1 style={styles.heading}>View Results</h1>
        <p style={styles.subheading}>"Meet our shining stars — congratulations on getting selected! All the best for your future."</p>
      </div>

      <div className="container">
  {loading && <p className="text-center">Loading students...</p>}
  {error && <p className="text-center text-danger">{error}</p>}

  <div className="row">
    {results.length > 0 ? (
      results.map((result, index) => (
        <div key={index} className="col-md-4 mb-4">
          <div
            className="card shadow job-card"
            style={hoveredCard === index ? { ...styles.card, ...styles.cardHover } : styles.card}
            onMouseEnter={() => setHoveredCard(index)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="card-body">
              <h5 className="card-title">
                <FaBuilding /> {result.companyName}
              </h5>
              <p>
                <FaBriefcase /> <strong>Job:</strong> {result.jobTitle}
              </p>
              <p>
                <FaMoneyBillWave /> <strong>Package:</strong> {result.salaryPackage}
              </p>
              {/* 🆕 Posted Date */}
              <p className="text-muted" style={{ fontSize: "14px" }}>
              <FaCalendarAlt />  <strong>Posted on:</strong> {new Date(result.createdAt).toLocaleDateString()}
              </p>

              <button
                className="btn btn-primary"
                onClick={() => handleViewResult(result)}
              >
                View Result
              </button>
            </div>
          </div>
        </div>
      ))
    ) : (
      <p className="text-center">No students found.</p>
    )}
  </div>
</div>


       

      {selectedResult && <ResultPopup result={selectedResult} closePopup={closePopup} />}

      <h1 style={styles.h1}>Results posted by Companies</h1>

      <div className="container">
  {loading ? (
    <p className="text-center" style={styles.loading}>Loading placement drives...</p>
  ) : error ? (
    <p className="text-center text-danger" style={styles.error}>{error}</p>
  ) : drives.length > 0 ? (
    <div className="row">
  {drives
  //.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);
    console.log('DateA:', dateA, 'DateB:', dateB); // Debugging log
    return dateB - dateA;  // Sort descending (newest first)
  })
  .map((drive, index) => (  // <-- include index here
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
           {/* 🆕 Posted Date */}
          

           <p className="text-muted" style={{ fontSize: "14px" }}>
              <FaCalendarAlt />  <strong>Posted on:</strong> {new Date(drive.createdAt).toLocaleDateString()}
              </p>

              <button
                className="btn btn-primary"
                
                onClick={() => handleViewResult(drive)}
              >
                View Result
              </button>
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
        <h2>{selectedDrive.companyName} - {selectedDrive.jobName}</h2>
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
        <button className="btn btn-danger" onClick={closePopup}>Close</button>
      </div>
    </div>
  )}
</div>



    </Layoutc>
  );
};

const styles = {
  // Banner Styles
  h1: {
    fontSize: "2rem",            // Adjust font size
    fontWeight: "bold",          // Make the text bold
    color: "#333",               // Dark gray color
    marginBottom: "60px",        // Space below the heading
    textAlign: "center",         // Center align the text
    margin: "0 auto",            // Ensure it stays centered horizontally
    display: "block",            // Block-level element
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
  heading: {
    fontSize: "36px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  subheading: {
    fontSize: "18px",
    opacity: 0.9,
  },

  // Popup Styles
  popupOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    zIndex: 1000,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  popup: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    width: "80%",
    maxWidth: "900px",
    overflowY: "auto",
  },
  
  // Card hover and base card styles
  card: {
    transition: "transform 0.3s, box-shadow 0.3s",
    boxShadow: "0 6px 20px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    padding: "20px",
    marginBottom: "20px",
  },
  cardHover: {
    transform: "scale(1.05)",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.2)",
  },

  // Table Styles
  tableWrapper: {
    marginTop: "20px",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },
  tableHead: {
    backgroundColor: "#f5f5f5",
    fontWeight: "bold",
  },
  tableCell: {
    padding: "8px",
    textAlign: "left",
    borderBottom: "1px solid #ddd",
  },

  // Button Styles
  viewButton: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "8px 16px",
    cursor: "pointer",
    borderRadius: "5px",
    marginTop: "10px",
    fontWeight: "bold",
    transition: "background-color 0.3s",
  },
  viewButtonHover: {
    backgroundColor: "#0056b3",
  },

  // Layout Styles
  companyName: {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "10px",
  },
  textMuted: {
    fontSize: "14px",
    color: "#777",
  },

  // Loading and Error Messages
  loading: {
    textAlign: "center",
    fontSize: "18px",
    color: "#888",
  },
  noResults: {
    textAlign: "center",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#444",
  },
  error: {
    textAlign: "center",
    fontSize: "16px",
    color: "red",
  },

  // Placement Drive Card Wrapper
  cardWrapper: {
    marginBottom: "20px",
    borderRadius: "8px",
  },
  cardBody: {
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: "8px",
  },

  // Result Button in Popup
  resultButton: {
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    padding: "8px 16px",
    cursor: "pointer",
    borderRadius: "5px",
    marginTop: "10px",
    fontWeight: "bold",
    transition: "background-color 0.3s",
  },
  resultButtonHover: {
    backgroundColor: "#218838",
  },

  // Responsive Styles
  container: {
    padding: "20px",
  },
  row: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
  },
  col: {
    flex: "1 1 30%",
    boxSizing: "border-box",
    minWidth: "250px",
  },

  // Additional Custom Styling

  
};




export default SelectedStudents;
