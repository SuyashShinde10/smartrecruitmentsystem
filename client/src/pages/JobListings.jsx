import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout/Layout';
import axios from 'axios';
import Swal from 'sweetalert2';

import {
  FaEye,
  FaCheckCircle,
  FaBriefcase,
  FaMapMarkerAlt,
  FaDollarSign,
  FaCalendarAlt,
} from "react-icons/fa";
import { useStudentContext } from "../context/StudentContext";

const JobListings = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [appliedJobs, setAppliedJobs] = useState([]); // Stores applied jobs for the user
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [finalConfirmDialog, setFinalConfirmDialog] = useState(false);
  const [marks, setMarks] = useState({ marks10th: '', marks12th: '', cgpi: '' });
  const [resume, setResume] = useState(null); // Local resume state
  const { studentInfo } = useStudentContext();
  const [jobsWithStatus, setJobsWithStatus] = useState([]);

  const info = studentInfo || JSON.parse(localStorage.getItem("studentInfo"));
  
  useEffect(() => {
    const fetchApprovedJobs = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/approved-jobs", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        if (res.data.success && res.data.jobs) {
          const sortedJobs = res.data.jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          setJobs(sortedJobs);
        } else {
          console.error("Failed to fetch approved jobs");
        }
      } catch (error) {
        console.error("Error fetching approved jobs:", error);
      }
    };

    fetchApprovedJobs();

    // Fetch applied jobs from localStorage for the specific user
    const storedAppliedJobs = JSON.parse(localStorage.getItem(`appliedJobs_${info?.email}`) || '[]');
    setAppliedJobs(storedAppliedJobs);
  }, [info]);

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return isNaN(date.getTime()) ? "Invalid Date" : date.toLocaleString();
  };

  const isNewJob = (createdAt) => {
    const postedDate = new Date(createdAt);
    const now = new Date();
    const diffInHours = (now - postedDate) / (1000 * 60 * 60);
    return diffInHours <= 1;
  };

  const handleDetailsClick = (job) => {
    setSelectedJob(job);
    setShowDetails(true);
  };

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setConfirmDialog(true);
  };

  const handleConfirmApply = () => {
    const { marks10th, marks12th, cgpi } = marks;
  
    const isValid =
      marks10th >= 0 && marks10th <= 100 &&
      marks12th >= 0 && marks12th <= 100 &&
      cgpi >= 0 && cgpi <= 10;
  
    if (!isValid) {
      alert("Please enter valid marks:\n10th and 12th: 0-100\nCGPA: 0-10");
      return;
    }
  
    if (appliedJobs.includes(selectedJob._id)) {
      return;
    }
  
    setFinalConfirmDialog(true);
    setConfirmDialog(false);
  };
  

  const handleFinalApply = async () => {
    const { marks10th, marks12th, cgpi } = marks;
    const { name, email, branch, academicYear } = info || JSON.parse(localStorage.getItem("studentInfo"));
    const studentId = localStorage.getItem('studentId');
    const companyId = selectedJob.companyId;
    const jobId = selectedJob._id;

    // Validate required fields
    if (!marks10th || !marks12th || !cgpi || !name || !email || !branch || !academicYear || !studentId || !resume) {
      console.error('Validation failed. Missing fields');
      return;
    }

    const formData = new FormData();
    formData.append('resume', resume);
    formData.append('jobId', jobId);
    formData.append('companyId', companyId);
    formData.append('studentId', studentId);
    formData.append('name', name);
    formData.append('email', email);
    formData.append('branch', branch);
    formData.append('academicYear', academicYear);
    formData.append('marks10th', marks10th);
    formData.append('marks12th', marks12th);
    formData.append('cgpi', cgpi);

    try {
      const res = await axios.post('http://localhost:8080/api/apply', formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (res.data.success) {
        const updatedAppliedJobs = [...appliedJobs, selectedJob._id];
        setAppliedJobs(updatedAppliedJobs);
        // Save the applied jobs in localStorage specific to the user
        localStorage.setItem(`appliedJobs_${info?.email}`, JSON.stringify(updatedAppliedJobs));
        setFinalConfirmDialog(false); // Close final confirm dialog
        setJobs(prevJobs =>
          prevJobs.map(job =>
            job._id === selectedJob._id
              ? { ...job, isApplied: true }
              : job
          )
        );
        Swal.fire({
          icon: 'success',
          title: 'Application Successful',
          text: 'You have successfully applied for the job.',
          confirmButtonColor: '#28a745',
        });
      } else {
        console.error('Failed to apply for the job:', res.data.message);
      }
    } catch (error) {
      console.error("Error applying for the job:", error);
    }
  };

  const isDeadlinePassed = (deadline) => {
    const now = new Date();
    const jobDeadline = new Date(deadline);
    return jobDeadline < now;
  };
  
  return (
    <Layout title="JobListings - Smart Campus Recruitment System">
      <div className="job-banner">
        <h1>Find Your Dream Job</h1>
        <p>Explore top opportunities in leading companies before deadine</p>
        <p>⚠️ Don't miss out! This job opportunity will be disabled after the application deadline.</p>
      </div>

      <div className="job-list">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job._id} className="job-card">
              <h2>
                {job.jobTitle}
                {isNewJob(job.createdAt) && (
                  <span>🆕 New</span>
                )}
              </h2>
              <p><strong><FaBriefcase /> Company:</strong> {job.companyName}</p>
              <p><strong><FaMapMarkerAlt /> Location:</strong> {job.location}</p>
              <p><strong><FaDollarSign /> Salary Package:</strong> {job.package}</p>
              <p><strong><FaCalendarAlt /> Deadline:</strong> {job.deadline ? formatDate(job.deadline) : "Not Provided"}</p>
              <p><strong>🎓 Eligible Branches:</strong> {job.eligibleBranches?.join(', ') || "Not Specified"}</p>

              <button onClick={() => handleDetailsClick(job)}><FaEye /> Details</button>
              <button
  onClick={() => handleApplyClick(job)}
  disabled={appliedJobs.includes(job._id) || job.isApplied || isDeadlinePassed(job.deadline)}
  style={{
    backgroundColor:
      appliedJobs.includes(job._id) || job.isApplied
        ? 'grey'
        : isDeadlinePassed(job.deadline)
          ? '#f28b82'
          : '#007bff',
    color: 'white',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor:
      appliedJobs.includes(job._id) || job.isApplied || isDeadlinePassed(job.deadline)
        ? 'not-allowed'
        : 'pointer', // ✅ Only show pointer if Apply Now
    opacity: 1,
  }}
>
  {appliedJobs.includes(job._id) || job.isApplied ? (
    <>
      <FaCheckCircle style={{ marginRight: '5px' }} /> Applied
    </>
  ) : isDeadlinePassed(job.deadline) ? (
    'Closed'
  ) : (
    'Apply Now'
  )}
</button>



            </div>
          ))
        ) : (
          <p>No job listings available.</p>
        )}
      </div>

      {showDetails && selectedJob && (
        <div className="modal">
          <div className="modal-content">
            <h2>{selectedJob.jobTitle}</h2>
            <p><strong>🏢 Company:</strong> {selectedJob.companyName}</p>
            <p><strong>📍 Location:</strong> {selectedJob.location}</p>
            <p><strong>💰 Salary Package:</strong> {selectedJob.package}</p>
            <p><strong>📝 Job Description:</strong> {selectedJob.description}</p>
            <p><strong>🎯 Requirements:</strong> {selectedJob.requirements}</p>
            <p><strong>📅 Deadline:</strong> {selectedJob.deadline ? formatDate(selectedJob.deadline) : "Not Provided"}</p>
            <p><strong>🎓 Eligible Branches:</strong> {selectedJob.eligibleBranches?.join(', ') || "Not Specified"}</p>
            <button onClick={() => setShowDetails(false)}>Close</button>
          </div>
        </div>
      )}

      {confirmDialog && (
        <div className="modal">
          <div className="modal-contentt">
            <h2>Confirm Application</h2>
            <p>Apply for <strong>{selectedJob?.jobTitle}</strong> at <strong>{selectedJob?.companyName}</strong>? </p>

            <div className="marks-section">
              <label>10th Marks (%)</label>
              <input type="number" value={marks.marks10th} onChange={(e) => setMarks({ ...marks, marks10th: e.target.value })} />
              <label>12th Marks (%)</label>
              <input type="number" value={marks.marks12th} onChange={(e) => setMarks({ ...marks, marks12th: e.target.value })} />
              <label>CGPA</label>
              <input type="number" step="0.01" value={marks.cgpi} onChange={(e) => setMarks({ ...marks, cgpi: e.target.value })} />

              <label>Name</label>
              <input type="text" value={info?.name} readOnly />
              <label>Email</label>
              <input type="email" value={info?.email} readOnly />
              <label>Branch</label>
              <input type="text" value={info?.branch} readOnly />
              <label>Academic Year</label>
              <input type="text" value={info?.academicYear} readOnly />
              <label>Resume</label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setResume(e.target.files[0])}
              />
            </div>

            {(!marks.marks10th || !marks.marks12th || !marks.cgpi || !info?.name || !info?.email || !info?.branch || !info?.academicYear || !resume) && (
              <p className="error-message">⚠️ Please fill in all fields before applying.</p>
            )}

           {/* ✅ Place this section below resume upload and before buttons */}
      {appliedJobs.includes(selectedJob?._id) && (
        <p className="error-message">✅ You have already applied for this job.</p>
      )}

      <div className="button-container">
        <button onClick={() => setConfirmDialog(false)}>Cancel</button>
        <button
          onClick={handleConfirmApply}
          disabled={
            !marks.marks10th || !marks.marks12th || !marks.cgpi || !resume ||
            appliedJobs.includes(selectedJob?._id)
          }
        >
          Apply
        </button>
      </div>
    </div>
  </div>
)}

      {finalConfirmDialog && (
        <div className="modal">
          <div className="modal-contentt">
            <h2>Final Confirmation</h2>
            <p><strong>Job:</strong> {selectedJob.jobTitle} at {selectedJob.companyName}</p>
            <p><strong>Location:</strong> {selectedJob.location}</p>
            <p><strong>Package:</strong> {selectedJob.package}</p>
            <p><strong>Student:</strong> {info.name} ({info.email})</p>
            <p><strong>Branch:</strong> {info.branch}, Year: {info.academicYear}</p>
            <p><strong>10th Marks:</strong> {marks.marks10th} %</p>
            <p><strong>12th Marks:</strong> {marks.marks12th} %</p>
            <p><strong>CGPA:</strong> {marks.cgpi}</p>

            <div className="button-container">
              <button onClick={() => setFinalConfirmDialog(false)}>Cancel</button>
              <button onClick={handleFinalApply}>Confirm Apply</button>
            </div>
          </div>
        </div>
      )}
   



       <style jsx>{`
        /* Add your styles here */
        .job-banner {
          text-align: center;
          padding: 100px 20px;
          color: white;
          background: linear-gradient(to right, rgb(18, 59, 148), #1e3a8a);
          border-radius: 8px;
          margin: 20px;
        }
        .job-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          padding: 20px;
        }
        .job-card {
          background: #ffffff;
          padding: 20px;
          border-radius: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: transform 0.2s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 10px;
        }
        
        .job-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        }
        
        .job-card h2 {
          font-size: 1.3rem;
          margin-bottom: 5px;
          color: #1e3a8a;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        
        .job-card p {
          font-size: 0.95rem;
          color: #333;
          margin: 4px 0;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .job-card button {
          margin-top: 8px;
          padding: 10px 14px;
          border: none;
          border-radius: 8px;
          background: #1e3a8a;
          color: white;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        
        .job-card button:hover {
          background: #274bb4;
        }
        
        .job-card button:disabled {
          background: #6c757d;
          cursor: not-allowed;
        }
        
        .job-card span {
          font-size: 0.75rem;
          padding: 2px 6px;
          border-radius: 4px;
          background-color: #28a745;
          color: white;
          margin-left: 10px;
          font-weight: bold;
        }
        
        .modal {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }
        .modal-content, .modal-contentt {
          background: white;
          padding: 20px;
          border-radius: 10px;
          max-height: 80vh;
          overflow-y: auto;
        }
        .modal-content {
          width: 400px;
        }
        .modal-contentt {
          width: 450px;
          text-align: center;
        }
        .modal-contentt .marks-section {
          margin: 15px 0;
        }
        .marks-section input {
          padding: 8px;
          border-radius: 6px;
          width: 100%;
          border: 1px solid #ccc;
        }
        .error-message {
          color: red;
          font-weight: bold;
        }
        .button-container {
          display: flex;
          justify-content: space-between;
          margin-top: 10px;
        }
        .button-container button {
          flex: 1;
          margin: 5px;
          padding: 10px;
          border: none;
          border-radius: 6px;
          color: white;
          font-weight: bold;
          cursor: pointer;
        }
        .button-container button:first-child {
          background-color: #dc3545;
        }
        .button-container button:last-child {
          background-color: #28a745;
        }
        .modal-content button {
          background-color: #dc3545;
          color: white;
          padding: 8px 12px;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          margin-top: 10px;
        }
      `}</style>
    </Layout>
  );
};

export default JobListings;
//new stu