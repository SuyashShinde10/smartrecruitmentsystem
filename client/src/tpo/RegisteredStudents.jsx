import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import TpoHeader from './TpoHeader';
import axios from 'axios';

const RegisteredStudents = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/users/all-users');
        setUsers(res.data.users || []);
      } catch (err) {
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const getStatus = (academicYear) => {
    return currentYear - academicYear >= 1 && academicYear !== currentYear ? 'Inactive' : 'Active';
  };

  const filteredUsers = users.filter(user => {
    const isYearMatch = selectedYear === 'All' || String(user.academicYear) === selectedYear;
    const isBranchMatch = selectedBranch === 'All' || user.branch === selectedBranch;
    const isStatusMatch = selectedStatus === 'All' || getStatus(user.academicYear) === selectedStatus;
    const matchesSearch =
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.registrationno?.toLowerCase().includes(searchTerm.toLowerCase());

    return isYearMatch && isBranchMatch && isStatusMatch && matchesSearch;
  });

  const downloadCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Registration No', 'Branch', 'Academic Year', 'Status'];
    const rows = filteredUsers.map(user => [
      user.name || 'N/A',
      user.email || 'N/A',
      user.phone || 'N/A',
      user.registrationno || 'N/A',
      user.branch || 'N/A',
      user.academicYear || 'N/A',
      getStatus(user.academicYear)
    ]);

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'registered_students.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadPDF = async () => {
    const jsPDFModule = await import('jspdf');
    const autoTable = (await import('jspdf-autotable')).default;
  
    const doc = new jsPDFModule.jsPDF();
  
    doc.text('Registered Students', 14, 16);
  
    const tableColumn = ['Name', 'Email', 'Phone', 'Reg No', 'Branch', 'Year', 'Status'];
    const tableRows = filteredUsers.map(user => [
      user.name || 'N/A',
      user.email || 'N/A',
      user.phone || 'N/A',
      user.registrationno || 'N/A',
      user.branch || 'N/A',
      user.academicYear || 'N/A',
      getStatus(user.academicYear)
    ]);
  
    autoTable(doc, {
      startY: 20,
      head: [tableColumn],
      body: tableRows,
      styles: { fontSize: 8 }
    });
  
    doc.save('registered_students.pdf');
  };
  

  return (
    <div style={styles.dashboardContainer}>
      <Sidebar />
      <div style={styles.mainContent}>
        <TpoHeader />
        <div style={styles.contentWrapper}>
          <h5 className="mb-3">Registered Students</h5>

          {/* Filters and Search */}
          <div className="mb-3 d-flex flex-wrap gap-3">
            <div>
              <label htmlFor="yearFilter" className="form-label">Academic Year:</label>
              <select
                id="yearFilter"
                className="form-select"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
              >
                <option value="All">All</option>
                <option value="2022">2022</option>
                <option value="2023">2023</option>
                <option value="2024">2024</option>
                <option value="2025">2025</option>
              </select>
            </div>

            <div>
              <label htmlFor="branchFilter" className="form-label">Branch:</label>
              <select
                id="branchFilter"
                className="form-select"
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
              >
                <option value="All">All</option>
                <option value="MCA">MCA</option>
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="Mechanical">Mechanical</option>
              </select>
            </div>

            <div>
              <label htmlFor="statusFilter" className="form-label">Status:</label>
              <select
                id="statusFilter"
                className="form-select"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            <div style={{ flexGrow: 1 }}>
              <label htmlFor="searchInput" className="form-label">Search:</label>
              <input
                type="text"
                id="searchInput"
                className="form-control"
                placeholder="Search by name, email or reg. no"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Download Buttons */}
          <div className="d-flex justify-content-end gap-2 mb-3">
            <button className="btn btn-success" onClick={downloadCSV}>⬇️ Download CSV</button>
            <button className="btn btn-danger" onClick={downloadPDF}>⬇️ Download PDF</button>
          </div>

          {/* Loading / Table */}
          {loading ? (
            <div className="text-center my-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredUsers.length === 0 ? (
            <p>No students found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-bordered" style={styles.table}>
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Registration No</th>
                    <th>Branch</th>
                    <th>Academic Year</th>
                    <th>Status</th>
                    <th>Resume</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <tr key={user._id}>
                      <td>{index + 1}</td>
                      <td>{user.name || 'N/A'}</td>
                      <td>{user.email || 'N/A'}</td>
                      <td>{user.phone || 'N/A'}</td>
                      <td>{user.registrationno || 'N/A'}</td>
                      <td>{user.branch || 'N/A'}</td>
                      <td>{user.academicYear || 'N/A'}</td>
                      <td style={{ color: getStatus(user.academicYear) === 'Inactive' ? 'red' : 'green' }}>
                        {getStatus(user.academicYear)}
                      </td>
                      <td>
                      {user.resume ? (
                         <a
                         href={`http://localhost:8080/uploads/${user.resume?.split(/[/\\]/).pop()}`}
                         target="_blank"
                         rel="noreferrer"
                       >
                         📄 Resume
                       </a>
                       
                        ) : (
                          'N/A'
                        )}
                      </td>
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
    display: 'flex',
  },
  mainContent: {
    marginLeft: '260px',
    padding: '20px',
    width: '100%',
    minHeight: '100vh',
    backgroundColor: '#f4f6f9',
    color: '#192A56',
  },
  contentWrapper: {
    maxWidth: '1100px',
    margin: '0 auto',
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
  },
  table: {
    borderRadius: '10px',
    overflow: 'hidden',
  },
};

export default RegisteredStudents;
//new