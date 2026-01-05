import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBriefcase, FaMapMarkerAlt, FaDollarSign, FaCalendarAlt, FaEye, FaCheckCircle } from 'react-icons/fa';
import { useJobContext } from '../context/JobContext';
import Header from './TpoHeader';
import Sidebar from './Sidebar';
import axios from 'axios';
import Swal from 'sweetalert2';

function JobListings() {
  const { approvedJobs, setApprovedJobs } = useJobContext();
  const [pendingJobs, setPendingJobs] = useState([]);
  const [approvedJobList, setApprovedJobList] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showResultModal, setShowResultModal] = useState(false);
  const [submittedJobIds, setSubmittedJobIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');


  const [resultData, setResultData] = useState({
    studentName: '',
    companyId: '',
    companyName: '',   // New field for Company Name
    jobTitle: '',      // New field for Job Title
    salaryPackage: '', // New field for Salary Package
    jobId: '',
    resultId: '',
    selectedStudents: []
  });

  useEffect(() => {
    const fetchSubmittedResults = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/results');
        if (res.data.success) {
          const jobIds = res.data.results.map(result => result.jobId);
          setSubmittedJobIds(jobIds);
        }
      } catch (err) {
        console.error('Error fetching submitted results:', err);
      }
    };
  
    fetchSubmittedResults();
  }, []);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/jobs/all', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        });

        if (res.data.success && res.data.jobs) {
          const sortedJobs = res.data.jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          const pending = sortedJobs.filter(job => !job.approved);
          const approved = sortedJobs.filter(job => job.approved);

          setPendingJobs(pending);
          setApprovedJobList(approved);
        } else {
          console.error('Failed to fetch jobs');
        }
      } catch (error) {
        console.error('Error fetching jobs:', error);
      }
    };

    fetchJobs();
  }, []);

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return isNaN(date.getTime()) ? 'Invalid Date' : date.toLocaleString();
  };
  const [hover, setHover] = useState(false);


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

  const handleApprove = async (job) => {
    if (approvedJobs.some(approvedJob => approvedJob.jobId === job._id)) return;


    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to approve this job posting?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#28a745',  // Green
      cancelButtonColor: '#d33',      // Red
      confirmButtonText: 'Yes, approve it!',
      cancelButtonText: 'Cancel'
    });
  
    if (!result.isConfirmed) {
      return; // Cancelled
    }
    
    try {
      const res = await axios.post(
        `http://localhost:8080/api/approved-jobs/approve/${job._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      if (res.data.message === 'Job approved successfully') {
        const refreshJobs = async () => {
          try {
            const res = await axios.get('http://localhost:8080/api/jobs/all', {
              headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
              },
            });

            if (res.data.success && res.data.jobs) {
              const sortedJobs = res.data.jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
              const pending = sortedJobs.filter(job => !job.approved);
              const approved = sortedJobs.filter(job => job.approved);

              setPendingJobs(pending);
              setApprovedJobList(approved);
            }
          } catch (error) {
            console.error('Error re-fetching jobs:', error);
          }
        };

        refreshJobs();
      }
    } catch (error) {
      console.error('Error approving job:', error);
    }
  };

  const handleCreateResultClick = (job) => {
    setResultData({
      studentName: '',
      companyId: job.companyId || '',
      companyName: job.companyName || '', // New field initialized
      jobTitle: job.jobTitle || '',       // New field initialized
      salaryPackage: job.package || '',   // New field initialized
      jobId: job._id,
      resultId: '',
      selectedStudents: []
    });
    setShowResultModal(true);
  };

  const handleStudentChange = (index, field, value) => {
    const updatedStudents = [...resultData.selectedStudents];
    updatedStudents[index][field] = value;
    setResultData({ ...resultData, selectedStudents: updatedStudents });
  };

  const addStudent = () => {
    setResultData({
      ...resultData,
      selectedStudents: [
        ...resultData.selectedStudents,
        { name: '', email: '', branch: '', prNo: '' }
      ]
    });
  };

  const handleSubmitResult = async (e) => {
    e.preventDefault();
    
    // SweetAlert confirmation before submitting the result
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "Do you want to submit the result? Please confirm after preview.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#28a745',  // Green color
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, submit it!',
      cancelButtonText: 'Cancel'
    });
  
    if (!result.isConfirmed) {
      return; // If canceled, don't submit
    }
  
    try {
      const res = await axios.post('http://localhost:8080/api/results/create', resultData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
  
      if (res.data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: '✅ Result created successfully!',
          confirmButtonColor: '#3085d6'
        });
        setShowResultModal(false);
    
        // Add the jobId to submittedJobIds immediately
        setSubmittedJobIds(prev => [...prev, resultData.jobId]);
    
      } else {
        Swal.fire({
          icon: 'warning',
          title: 'Failed!',
          text: '⚠️ Failed to create result.',
          confirmButtonColor: '#f0ad4e'
        });
      }
    } catch (err) {
      console.error('Error creating result:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: '🚨 An error occurred while creating the result.',
        confirmButtonColor: '#d33'
      });
    }
  }
  
  const filteredPendingJobs = pendingJobs.filter((job) =>
  job.jobTitle.toLowerCase().includes(searchTerm) ||
  job.companyName.toLowerCase().includes(searchTerm) ||
  job.location.toLowerCase().includes(searchTerm)
);

const filteredApprovedJobs = approvedJobList.filter((job) =>
  job.jobTitle.toLowerCase().includes(searchTerm) ||
  job.companyName.toLowerCase().includes(searchTerm) ||
  job.location.toLowerCase().includes(searchTerm)
);

const isDeadlinePassed = (deadline) => {
  return new Date(deadline) < new Date();
};

  return (
    <div className="approve-jobs-container">
      <Sidebar />
      <div className="main-content">
        <Header />

        <div style={{ padding: '10px 20px' }}>
  <input
    type="text"
    placeholder="🔍 Search by job title, company or location"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
    style={{
      width: '100%',
      padding: '12px',
      borderRadius: '8px',
      border: '1px solid #ccc',
      fontSize: '16px',
      marginBottom: '20px'
    }}
  />
</div>


        <h1>🕓 Pending Jobs</h1>
        <div className="job-list">
        {filteredPendingJobs.length > 0 ? (
    filteredPendingJobs.map((job) => (
              <div key={job._id} className="job-card">
                <h2>
                  {job.jobTitle}
                  {isNewJob(job.createdAt) && (
                    <span className="new-badge">🆕 New</span>
                  )}
                </h2>
                <p><strong><FaBriefcase /> Company:</strong> {job.companyName}</p>
                <p><strong><FaMapMarkerAlt /> Location:</strong> {job.location}</p>
                <p><strong><FaDollarSign /> Salary Package:</strong> {job.package}</p>
                <p><strong><FaCalendarAlt /> Deadline:</strong> {formatDate(job.deadline)}</p>
                <button onClick={() => handleDetailsClick(job)}><FaEye /> Details</button>
                {isDeadlinePassed(job.deadline) ? (
  <button disabled style={{ backgroundColor: '#f28b82', color: '#fff' }}>
    Applications Closed 
  </button>
) : (
  <button onClick={() => handleApprove(job)}><FaCheckCircle /> Approve</button>
)}

              </div>
            ))
          ) : (
            <p>No pending jobs available.</p>
          )}
        </div>

        <hr style={{ margin: '40px 0' }} />
        <h1>✅ Approved Jobs</h1>
        <div className="job-list">
        {approvedJobList.length > 0 ? (
  filteredApprovedJobs.map((job) => (
              <div key={job._id} className="job-card">
                 {isDeadlinePassed(job.deadline) && (
  <span style={{ color: 'red', fontWeight: 'bold', marginTop: '10px', display: 'inline-block' }}>
    Applications Closed
  </span>
)}

                <h2>{job.jobTitle}</h2>
                <p><strong><FaBriefcase /> Company:</strong> {job.companyName}</p>
                <p><strong><FaMapMarkerAlt /> Location:</strong> {job.location}</p>
                <p><strong><FaDollarSign /> Salary Package:</strong> {job.package}</p>
                <p><strong><FaCalendarAlt /> Deadline:</strong> {formatDate(job.deadline)}</p>
                <button onClick={() => handleDetailsClick(job)}><FaEye /> Details</button>
                <button disabled><FaCheckCircle /> Approved</button>
               {/* 👇 Here we replace the Create Result button with a badge if already submitted */}
              

{submittedJobIds.includes(job._id) ? (
  <span style={{
    backgroundColor: '#e6ffe6',
    color: 'green',
    padding: '6px 12px',
    borderRadius: '8px',
    fontWeight: 'bold',
    fontSize: '14px',
    display: 'inline-block',
    marginTop: '10px'
  }}>
    ✅ Result Created
  </span>
) : (
  <button onClick={() => handleCreateResultClick(job)} disabled={submittedJobIds.includes(job._id)}>
    🎓 Create Result
  </button>
)}

              </div>
            ))
          ) : (
            <p>No approved jobs available yet.</p>
          )}
        </div>
        
         {/* Modal */}
         {showDetails && selectedJob && (
          <div className="modal">
            <div className="modal-content">
              <h2>{selectedJob.jobTitle}</h2>
              <p><strong>🏢 Company:</strong> {selectedJob.companyName}</p>
              <p><strong>📍 Location:</strong> {selectedJob.location}</p>
              <p><strong>💰 Salary Package:</strong> {selectedJob.package}</p>
              <p><strong>📝 Job Description:</strong> {selectedJob.description}</p>
              <p><strong>🎯 Requirements:</strong> {selectedJob.requirements}</p>
              <p><strong>📅 Deadline:</strong> {formatDate(selectedJob.deadline)}</p>
              <p><strong>🎓 Eligible Branches:</strong> {selectedJob.eligibleBranches?.join(', ') || 'Not Specified'}</p>
              
              <button onClick={() => setShowDetails(false)} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ padding: "10px 20px", backgroundColor: hover ? "#c62828" : "#e53935", color: "#fff", border: "none", borderRadius: "8px", fontSize: "16px", fontWeight: "bold", cursor: "pointer", boxShadow: hover ? "0 6px 16px rgba(198, 40, 40, 0.4)" : "0 4px 12px rgba(229, 57, 53, 0.3)", transform: hover ? "scale(1.03)" : "scale(1)", transition: "all 0.3s ease-in-out" }}>Close</button>

            </div>
          </div>
        )}


        {showResultModal && (
          <div className="modal">
            <div className="modal-content">
              <h3>Create Placement Result</h3>
              <form onSubmit={handleSubmitResult}>
                <label>Company ID</label> 
                <input type="text" value={resultData.companyId} disabled />

                <label>Company Name</label>
                <input
                  type="text"
                  value={resultData.companyName} disabled
                  onChange={(e) => setResultData({ ...resultData, companyName: e.target.value })}
                  required
                />

                <label>Job Title</label>
                <input
                  type="text"
                  value={resultData.jobTitle} disabled
                  onChange={(e) => setResultData({ ...resultData, jobTitle: e.target.value })}
                  required
                />

                <label>Salary Package</label>
                <input
                  type="text"
                  value={resultData.salaryPackage} disabled
                  onChange={(e) => setResultData({ ...resultData, salaryPackage: e.target.value })}
                  required
                />

                <label>Job ID</label>
                <input type="text" value={resultData.jobId} disabled />

                <h5>Selected Students</h5>
                <div className="table-responsive">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Sr No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Branch</th>
                        <th>Year</th>
                      </tr>
                    </thead>
                    <tbody>
                      {resultData.selectedStudents.map((student, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>
                            <input
                              type="text"
                              value={student.name}
                              onChange={(e) => handleStudentChange(index, 'name', e.target.value)}
                              required
                            />
                          </td>
                          <td>
                            <input
                              type="email"
                              value={student.email}
                              onChange={(e) => handleStudentChange(index, 'email', e.target.value)}
                              required
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              value={student.branch}
                              onChange={(e) => handleStudentChange(index, 'branch', e.target.value)}
                              required
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              value={student.prNo}
                              onChange={(e) => handleStudentChange(index, 'prNo', e.target.value)}
                              required
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button type="button" onClick={addStudent} className="add-btn">+ Add Student</button>
                <br /><br />
                <button type="submit">Submit Results</button>
                <button type="button" onClick={() => setShowResultModal(false)} style={{ marginLeft: '10px' }}>Cancel</button>
              </form>
            </div>
          </div>
        )}
      </div>

      <style>
        {`
  .approve-jobs-container {
  display: flex;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.main-content {
  margin-left: 220px;
  padding: 30px 50px;
  background-color: #f9f9f9;
  min-height: 100vh;
  width: calc(100% - 220px);
  box-sizing: border-box;
}

h1 {
  font-size: 2rem;
  color: #333;
  margin-bottom: 20px;
  font-weight: bold;
}
  

.job-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 30px;
  margin-top: 20px;
}

.job-card {
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
  padding: 20px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.job-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.job-card h2 {
  font-size: 1.6rem;
  color: #333;
  margin-bottom: 10px;
  font-weight: 600;
}

.job-card p {
  font-size: 1rem;
  color: #666;
  margin: 5px 0;
}

.job-card button {
  margin-top: 10px;
  padding: 10px 15px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s ease;
}

.job-card button:hover {
  background-color: #0056b3;
}

.job-card button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.new-badge {
  margin-left: 10px;
  color: red;
  font-size: 14px;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 15px;
  width: 80%;
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
}

.modal-content h3 {
  font-size: 1.8rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
}

input[type="text"],
input[type="email"],
input[type="number"] {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}
    .job-list {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
            gap: 25px;
          }
          .job-card {
            background: #fff;
            border-radius: 15px;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
            padding: 22px;
          }
          .job-card h2 {
            font-size: 1.5rem;
            color: #003366;
            margin-bottom: 12px;
            font-weight: 600;
          }
          .job-card p {
            font-size: 0.95rem;
            margin: 8px 0;
            color: #444;
          }
          .job-card button {
            margin-top: 14px;
            margin-right: 10px;
            padding: 9px 16px;
            background-color: #0053a0;
            color: #fff;
            border: none;
            border-radius: 10px;
            cursor: pointer;
            font-weight: 500;
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .job-card button:disabled {
            background-color: #b4b4b4;
            cursor: not-allowed;
          }
          .new-badge {
            background: #28a745;
            color: white;
            font-size: 12px;
            padding: 3px 6px;
            border-radius: 4px;
            margin-left: 8px;
          }
          .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 20;
          }
          .modal-content {
            background-color: #fff;
            padding: 30px;
            border-radius: 15px;
            width: 500px;
            box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);
            z-index: 25;
          }


input[type="text"]:focus,
input[type="email"]:focus,
input[type="number"]:focus {
  border-color: #007bff;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

th, td {
  padding: 12px 15px;
  text-align: left;
  border-bottom: 1px solid #ddd;
  font-size: 1rem;
}

th {
  background-color: #f7f7f7;
  font-weight: 600;
  color: #333;
}

tr:hover {
  background-color: #f1f1f1;
}

button[type="submit"] {
  padding: 12px 18px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

button[type="submit"]:hover {
  background-color: #218838;
}

button[type="button"] {
  padding: 12px 18px;
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  margin-left: 10px;
  transition: background-color 0.3s ease;
}

button[type="button"]:hover {
  background-color: #c82333;
}

.add-btn {
  background-color: #17a2b8;
  color: white;
  font-size: 1rem;
  padding: 8px 12px;
  border-radius: 5px;
  margin-top: 10px;
  transition: background-color 0.3s ease;
}

.add-btn:hover {
  background-color: #138496;
}

@media (max-width: 768px) {
  .approve-jobs-container {
    flex-direction: column;
  }

  .main-content {
    margin-left: 0;
    width: 100%;
  }

  .job-list {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .details-btn {
  background-color: #6c757d; /* A neutral gray */
  color: #fff;
  padding: 10px 15px;
  margin-right: 10px;
  border: none;
  border-radius: 5px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.details-btn:hover {
  background-color: #5a6268;
}


  .modal-content {
    width: 90%;
  }
}

        `}
      </style>
    </div>
  );
}

export default JobListings;//pending 