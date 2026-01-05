import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layoutc from "../components/Layoutc/Layout";
import axios from "axios";
import Swal from 'sweetalert2';
import { useCompany } from "../context/CompanyContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faBuilding,
  faMapMarkerAlt,
  faMoneyBill,
  faCalendarAlt,
  faFileAlt,
  faListUl,
  faCodeBranch,
  faPaperPlane,
  faCheckCircle,
  faTimesCircle,
  faDownload,
  faSearch,
} from "@fortawesome/free-solid-svg-icons";

// FontAwesome icon mapping
const iconMap = {
  jobTitle: faBriefcase,
  companyName: faBuilding,
  location: faMapMarkerAlt,
  package: faMoneyBill,
  deadline: faCalendarAlt,
  description: faFileAlt,
  requirements: faListUl,
  eligibleBranches: faCodeBranch,
};

const PostJob = () => {
  const navigate = useNavigate();
  const { company } = useCompany();

  const [formData, setFormData] = useState({
    jobTitle: "",
    companyName: "",
    location: "",
    package: "",
    deadline: "",
    description: "",
    requirements: "",
    eligibleBranches: "",
  });

  const [errors, setErrors] = useState({});
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const [postedJobs, setPostedJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (company) {
      const companyName = company.companyName || company.name || "";
      setFormData((prev) => ({ ...prev, companyName }));
      localStorage.setItem("companyName", companyName);
      fetchPostedJobs(company._id);
    }
  }, [company]);

  const fetchPostedJobs = async (companyId) => {
    if (!companyId) return;
    setLoadingJobs(true);
    try {
      const res = await axios.get(`http://localhost:8080/api/jobs/company/${companyId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (res.data.success) {
        // Sort jobs by deadline or postedOn in descending order
        const sorted = (res.data.jobs || []).sort((a, b) => new Date(b.postedOn || b.createdAt) - new Date(a.postedOn || a.createdAt));
        setPostedJobs(sorted);
      } else {
        setPostedJobs([]);
      }
    } catch (err) {
      console.error("Failed to fetch posted jobs:", err);
      setPostedJobs([]);
    } finally {
      setLoadingJobs(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = {};
    Object.keys(formData).forEach((key) => {
      if (!formData[key]) {
        validationErrors[key] = `${key} is required`;
      }
    });

    if (formData.deadline) {
      const deadlineDate = new Date(formData.deadline);
      const now = new Date();
      if (deadlineDate < now) {
        validationErrors.deadline = "Deadline must be current or future date/time";
      }
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setShowConfirmationModal(true);
  };

  const confirmPostJob = async () => {
    try {
      const jobPayload = {
        ...formData,
        companyId: company?._id,
        deadline: new Date(formData.deadline),
        eligibleBranches: formData.eligibleBranches.split(",").map((b) => b.trim()),
      };

      const res = await axios.post("http://localhost:8080/api/jobs/post", jobPayload, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (res.data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: '✅ Job posted successfully!',
          confirmButtonColor: '#3085d6',
        });
      
        setShowConfirmationModal(false);
      
        const currentCompanyName = formData.companyName; // to avoid issue when resetting
      
        setFormData({
          jobTitle: "",
          companyName: currentCompanyName,
          location: "",
          package: "",
          deadline: "",
          description: "",
          requirements: "",
          eligibleBranches: "",
        });
      
        fetchPostedJobs(company._id);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Oops!',
          text: '❌ Failed to post job',
          confirmButtonColor: '#d33',
        });
      }
    } catch (err) {
      console.error("Error posting job:", err);
      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: err?.response?.data?.message || "Something went wrong while posting the job.",
        confirmButtonColor: '#d33',
      });
    }
    
  }; 
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleString();
  };

  const handleCSVExport = () => {
    const header = ["Job Title", "Location", "Package", "Deadline", "Requirements", "Eligible Branches"];
    const rows = filteredJobs.map((job) => [
      job.jobTitle,
      job.location,
      job.package,
      formatDate(job.deadline),
      job.requirements,
      job.eligibleBranches?.join(", "),
    ]);
    const csvContent = [header, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "posted_jobs.csv";
    link.click();
  };

  const filteredJobs = postedJobs.filter(
    (job) =>
      job.jobTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Layoutc title="PostJob - Smart Campus Recruitment System">
      <div style={styles.banner}>
        <h1 style={styles.heading}>Post Job</h1>
        <p style={styles.subheading}>Create new job listings for candidates to apply</p>
      </div>

      <div style={styles.container}>
        <form onSubmit={handleSubmit} style={styles.form}>
          {Object.keys(formData).map((key) => (
            <div key={key} style={styles.formGroup}>
              <label style={styles.label}>
                <FontAwesomeIcon icon={iconMap[key]} style={{ marginRight: "8px", color: "#1e3a8a" }} />
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </label>
              {key === "description" || key === "requirements" ? (
                <textarea name={key} value={formData[key]} onChange={handleChange} style={styles.textarea} />
              ) : (
                <input
                  type={key === "deadline" ? "datetime-local" : "text"}
                  name={key}
                  value={formData[key]}
                  onChange={handleChange}
                  style={styles.input}
                  min={key === "deadline" ? new Date().toISOString().slice(0, 16) : undefined}

                  readOnly={key === "companyName"} // 👈 This line makes only companyName read-only
    placeholder={key === "companyName" ? "Company name" : ""}
                />
              )}
              {errors[key] && <p style={styles.error}>{errors[key]}</p>}
            </div>
          ))}
          <button type="submit" style={styles.button}>
            <FontAwesomeIcon icon={faPaperPlane} style={{ marginRight: "8px" }} />
            Post Job
          </button>
        </form>

        {/* Filter and Export Tools */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "40px", alignItems: "center" }}>
          <input
            type="text"
            placeholder="🔍 Search job title or location"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ ...styles.input, maxWidth: "300px" }}
          />
          <button onClick={handleCSVExport} style={{ ...styles.button, maxWidth: "200px", marginLeft: "12px" }}>
            <FontAwesomeIcon icon={faDownload} style={{ marginRight: "8px" }} />
            Export CSV
          </button>
        </div>

        <div style={styles.gridContainer}>
          {loadingJobs ? (
            <p>Loading posted jobs...</p>
          ) : filteredJobs.length === 0 ? (
            <p>No jobs found.</p>
          ) : (
            filteredJobs.map((job) => (
              <div key={job._id} style={styles.jobCard}>
                <h3>{job.jobTitle}</h3>
                <p><FontAwesomeIcon icon={faBuilding} /> {job.companyName}</p>
                <p><FontAwesomeIcon icon={faMapMarkerAlt} /> {job.location}</p>
                <p><FontAwesomeIcon icon={faMoneyBill} /> {job.package}</p>
                <p><FontAwesomeIcon icon={faCalendarAlt} /> {formatDate(job.deadline)}</p>
                <p><strong>Requirements:</strong> {job.requirements}</p>
                <p><strong>Eligible Branches:</strong> {job.eligibleBranches?.join(", ")}</p>
                <p><strong>Approved:</strong> {job.approved ? "Yes" : "No"}</p>
                <p><small>Posted On: {formatDate(job.postedOn || job.createdAt)}</small></p>
              </div>
            ))
          )}
        </div>
      </div>

      {showConfirmationModal && (
        <div style={modalStyles.modal}>
          <div style={modalStyles.modalContent}>
            <h2>Confirm Job Posting</h2>
            {Object.keys(formData).map((key) => (
              <p key={key}>
                <FontAwesomeIcon icon={iconMap[key]} style={{ marginRight: "8px", color: "#1e3a8a" }} />
                <strong>{key}:</strong> {formData[key]}
              </p>
            ))}
            <button onClick={confirmPostJob} style={modalStyles.confirmButton}>
              <FontAwesomeIcon icon={faCheckCircle} style={{ marginRight: "8px" }} />
              Confirm & Post
            </button>
            <button onClick={() => setShowConfirmationModal(false)} style={modalStyles.cancelButton}>
              <FontAwesomeIcon icon={faTimesCircle} style={{ marginRight: "8px" }} />
              Cancel
            </button>
          </div>
        </div>
      )}
    </Layoutc>
  );
};

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "40px auto",
    padding: "30px",
    borderRadius: "16px",
    backgroundColor: "#ffffff",
    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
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
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  formGroup: {
    width: "100%",
  },
  label: {
    fontWeight: "600",
    marginBottom: "8px",
    display: "block",
    color: "#333",
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
  },
  textarea: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
    minHeight: "120px",
    resize: "vertical",
  },
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#1a73e8",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },
  error: {
    color: "red",
    fontSize: "14px",
  },
  gridContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  },
  jobCard: {
    backgroundColor: "#f0f4ff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 10px rgba(18, 59, 148, 0.2)",
  },
};

const modalStyles = {
  modal: {
    position: "fixed",
    zIndex: 9999,
    left: 0,
    top: 0,
    width: "100%",
    height: "100%",
    overflow: "auto",
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "16px",
    width: "90%",
    maxWidth: "600px",
    textAlign: "center",
  },
  confirmButton: {
    backgroundColor: "#28a745",
    color: "white",
    padding: "12px 24px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    margin: "10px",
    cursor: "pointer",
  },
  cancelButton: {
    backgroundColor: "#dc3545",
    color: "white",
    padding: "12px 24px",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    margin: "10px",
    cursor: "pointer",
  },
};

export default PostJob;
