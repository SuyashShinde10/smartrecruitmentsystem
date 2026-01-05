import React, { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "./Sidebar";
import TpoHeader from "./TpoHeader";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faEnvelope,
  faCodeBranch,
  faGraduationCap,
  faBuilding,
  faBriefcase,
  faMoneyBillWave,
  faCalendarAlt,
  faDownload,
} from "@fortawesome/free-solid-svg-icons";

const ViewResult = () => {
  const [results, setResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [branches, setBranches] = useState([]);
  const [years, setYears] = useState([]);
  const navigate = useNavigate();

  const [selectedCompany, setSelectedCompany] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await axios.get("http://localhost:8080/api/results", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      if (res.data.success && res.data.results) {
        const flattened = res.data.results.flatMap((result) =>
          result.selectedStudents.map((student) => ({
            _id: result._id,
            studentName: student.name,
            studentEmail: student.email,
            studentBranch: student.branch,
            studentAcademicYear: extractAcademicYearFromPR(student.prNo),
            companyName: result.companyName,
            jobTitle: result.jobTitle,
            salaryPackage: result.salaryPackage,
            selectedOn: result.createdAt,
          }))
        );

        setResults(flattened);
        setFilteredResults(flattened);

        const companySet = new Set();
        const branchSet = new Set();
        const yearSet = new Set();

        flattened.forEach((item) => {
          companySet.add(item.companyName);
          branchSet.add(item.studentBranch);
          yearSet.add(item.studentAcademicYear);
        });

        setCompanies(Array.from(companySet));
        setBranches(Array.from(branchSet));
        setYears(Array.from(yearSet));
      }
    } catch (error) {
      console.error("Error fetching results:", error);
    } finally {
      setLoading(false);
    }
  };

  const extractAcademicYearFromPR = (prNo) => {
    return prNo?.slice(0, 4) || "Unknown";
  };

  const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString();

  const handleFilterChange = () => {
    let filtered = [...results];

    if (selectedCompany) {
      filtered = filtered.filter((item) => item.companyName === selectedCompany);
    }
    if (selectedBranch) {
      filtered = filtered.filter((item) => item.studentBranch === selectedBranch);
    }
    if (selectedYear) {
      filtered = filtered.filter((item) => item.studentAcademicYear === selectedYear);
    }

    setFilteredResults(filtered);
  };

  useEffect(() => {
    handleFilterChange();
  }, [selectedCompany, selectedBranch, selectedYear]);

  const downloadCSV = () => {
    const headers = [
      "Student Name",
      "Email",
      "Branch",
      "Academic Year",
      "Company Name",
      "Job Title",
      "Package (LPA)",
      "Selected On",
    ];

    const rows = filteredResults.map((item) => [
      item.studentName,
      item.studentEmail,
      item.studentBranch,
      item.studentAcademicYear,
      item.companyName,
      item.jobTitle,
      item.salaryPackage,
      formatDate(item.selectedOn),
    ]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows]
        .map((e) => e.map((field) => `"${field}"`).join(","))
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.href = encodedUri;
    link.download = "selected_students_results.csv";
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

        <div style={styles.mainSection}>
          <h1 style={styles.pageTitle}>Selected Students Results</h1>

          <div style={styles.filtersContainer}>
            <select
              style={styles.filterSelect}
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
            >
              <option value="">All Companies</option>
              {companies.map((company, idx) => (
                <option key={idx} value={company}>
                  {company}
                </option>
              ))}
            </select>

            <select
              style={styles.filterSelect}
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
            >
              <option value="">All Branches</option>
              {branches.map((branch, idx) => (
                <option key={idx} value={branch}>
                  {branch}
                </option>
              ))}
            </select>

            <select
              style={styles.filterSelect}
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="">All Years</option>
              {years.map((year, idx) => (
                <option key={idx} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.buttonWrapper}>
            <button style={styles.csvButton} onClick={downloadCSV}>
              <FontAwesomeIcon icon={faDownload} /> Download CSV
            </button>

            <button
              style={styles.viewResultButton}
              onClick={() => navigate("/Resultscompany")}
            >
              Results from Company
            </button>
          </div>

          {loading ? (
            <div style={styles.loadingText}>Loading results...</div>
          ) : filteredResults.length === 0 ? (
            <div style={styles.noResultsText}>No matching results found.</div>
          ) : (
            <div style={styles.tableContainer}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th><FontAwesomeIcon icon={faUser} /> Student Name</th>
                    <th><FontAwesomeIcon icon={faEnvelope} /> Email</th>
                    <th><FontAwesomeIcon icon={faCodeBranch} /> Branch</th>
                    <th><FontAwesomeIcon icon={faGraduationCap} /> Academic Year</th>
                    <th><FontAwesomeIcon icon={faBuilding} /> Company Name</th>
                    <th><FontAwesomeIcon icon={faBriefcase} /> Job Title</th>
                    <th><FontAwesomeIcon icon={faMoneyBillWave} /> Package (LPA)</th>
                    <th><FontAwesomeIcon icon={faCalendarAlt} /> Selected On</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredResults.map((item, index) => (
                    <tr key={index}>
                      <td>{item.studentName}</td>
                      <td>{item.studentEmail}</td>
                      <td>{item.studentBranch}</td>
                      <td>{item.studentAcademicYear}</td>
                      <td>{item.companyName}</td>
                      <td>{item.jobTitle}</td>
                      <td>{item.salaryPackage}</td>
                      <td>{formatDate(item.selectedOn)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  dashboardContainer: {
    display: "flex",
  },
  sidebar: {
    width: "260px",
  },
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
  mainSection: {
    marginTop: "20px",
  },
  pageTitle: {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "20px",
  },
  filtersContainer: {
    display: "flex",
    gap: "15px",
    marginBottom: "20px",
  },
  filterSelect: {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    backgroundColor: "#fff",
  },
  buttonWrapper: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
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
  csvButton: {
    padding: "10px 20px",
    backgroundColor: "#27ae60",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
    height: "45px",
  },
  loadingText: {
    fontSize: "18px",
    fontWeight: "500",
    color: "#3498db",
    marginTop: "20px",
  },
  noResultsText: {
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
};

// Inject custom table styles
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

export default ViewResult;
