import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import TpoHeader from './TpoHeader';
import axios from 'axios';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const RegisteredCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await axios.get('http://localhost:8080/api/v1/company/all');
        setCompanies(res.data.companies || []);
      } catch (err) {
        console.error('Error fetching companies:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  const updateStatus = async (id, newStatus) => {
    try {
      console.log(`Updating company ID ${id} to status: ${newStatus}`);
      const res = await axios.put(`http://localhost:8080/api/v1/company/update-status/${id}`, {
        status: newStatus,
      });

      if (res.status === 200) {
        setCompanies(prevCompanies =>
          prevCompanies.map(company =>
            company._id === id ? { ...company, status: newStatus } : company
          )
        );
      } else {
        console.error('Failed to update company status:', res.data);
      }
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  // Filter companies based on searchTerm
  const filteredCompanies = companies.filter(company => {
    const term = searchTerm.toLowerCase();
    return (
      (company.companyName?.toLowerCase().includes(term) ?? false) ||
      (company.email?.toLowerCase().includes(term) ?? false) ||
      (company.hrName?.toLowerCase().includes(term) ?? false)
    );
  });

  // CSV Export function
  const exportCSV = () => {
    const headers = ['Company Name', 'Email', 'Phone', 'Website', 'HR Name', 'Status'];
    const rows = filteredCompanies.map(c => [
      c.companyName || 'N/A',
      c.email || 'N/A',
      c.phone || 'N/A',
      c.website || 'N/A',
      c.hrName || 'N/A',
      c.status || 'N/A',
    ]);

    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.map(field => `"${field}"`).join(',') + '\n';
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'registered_companies.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF Export function
  const exportPDF = () => {
    const doc = new jsPDF();
    const tableColumn = ['Company Name', 'Email', 'Phone', 'Website', 'HR Name', 'Status'];
    const tableRows = [];

    filteredCompanies.forEach(company => {
      const companyData = [
        company.companyName || 'N/A',
        company.email || 'N/A',
        company.phone || 'N/A',
        company.website || 'N/A',
        company.hrName || 'N/A',
        company.status || 'N/A',
      ];
      tableRows.push(companyData);
    });

    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 20,
    });
    doc.text('Registered Companies', 14, 15);
    doc.save('registered_companies.pdf');
  };

  return (
    <div style={styles.dashboardContainer}>
      <Sidebar />
      <div style={styles.mainContent}>
        <TpoHeader />
        <div style={styles.contentWrapper}>
          <h5 className="mb-4 fw-bold">Registered Companies</h5>

          {/* Search input */}
          <div className="mb-3 d-flex justify-content-between align-items-center">
            <input
              type="text"
              className="form-control"
              style={{ maxWidth: '300px' }}
              placeholder="Search by company, email, or HR name"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />

            <div>
              <button className="btn btn-outline-primary me-2" onClick={exportCSV}>
                Download CSV
              </button>
             
            </div>
          </div>

          {loading ? (
            <div className="text-center my-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : filteredCompanies.length === 0 ? (
            <p>No companies found.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-bordered" style={styles.table}>
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Company Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Website</th>
                    <th>HR Name</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCompanies.map((company, index) => (
                    <tr key={company._id}>
                      <td>{index + 1}</td>
                      <td>{company.companyName || 'N/A'}</td>
                      <td>{company.email || 'N/A'}</td>
                      <td>{company.phone || 'N/A'}</td>
                      <td>{company.website || 'N/A'}</td>
                      <td>{company.hrName || 'N/A'}</td>
                      <td>
                        {company.status === 'Approved' ? (
                          <span className="badge bg-success">Approved</span>
                        ) : company.status === 'Cancelled' ? (
                          <span className="badge bg-danger">Cancelled</span>
                        ) : (
                          <>
                            <button
                              className="btn btn-success btn-sm me-2"
                              onClick={() => updateStatus(company._id, 'Approved')}
                            >
                              Approve
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => updateStatus(company._id, 'Cancelled')}
                            >
                              Cancel
                            </button>
                          </>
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

export default RegisteredCompanies;
