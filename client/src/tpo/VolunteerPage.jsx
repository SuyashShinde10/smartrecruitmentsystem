import React, { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import TpoHeader from './TpoHeader';
import axios from 'axios';
import { FaSearch } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const VolunteerPage = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');


  const fetchVolunteers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:8080/api/volunteer?page=${page}&limit=10`);
      setVolunteers(response.data.volunteers || []);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching volunteer data:', err);
      setError('Failed to fetch volunteers. Please try again later.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, [page]);

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const updateStatus = async (id, newStatus) => {
    try {
      // Optimistically update the volunteer status locally
      setVolunteers(prevVolunteers =>
        prevVolunteers.map(v =>
          v._id === id ? { ...v, status: newStatus } : v
        )
      );
  
      // Make the API call to update the status in the backend
      const res = await axios.put(`http://localhost:8080/api/volunteer/update-status/${id}`, {
        status: newStatus,
      });
  
      if (res.status === 200) {
        // Successfully updated the status on the backend, re-fetch the volunteers
        fetchVolunteers();  // This ensures the latest data is fetched after the update
      } else {
        console.error('Failed to update volunteer status');
        // Revert the optimistic update if the backend update fails
        setVolunteers(prevVolunteers =>
          prevVolunteers.map(v =>
            v._id === id ? { ...v, status: newStatus === 'Approved' ? 'Cancelled' : 'Approved' } : v
          )
        );
      }
    } catch (err) {
      console.error('Error updating volunteer status:', err);
      // Revert back if there was an error
      setVolunteers(prevVolunteers =>
        prevVolunteers.map(v =>
          v._id === id ? { ...v, status: newStatus === 'Approved' ? 'Cancelled' : 'Approved' } : v
        )
      );
    }
  };
  
  const filteredVolunteers = volunteers.filter(volunteer =>
    volunteer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    volunteer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
  

  return (
    <div style={styles.dashboardContainer}>
      <Sidebar />
      <div style={styles.mainContent}>
        <TpoHeader />
        <div style={styles.contentWrapper}>
          <div style={styles.headerRow}>
          <input
    type="text"
    placeholder="Search by name or email"
    className="form-control w-50"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
            <Link to="/CreateTask" className="btn btn-primary">Create Task</Link>
          </div>

          <h5 className="mt-4 mb-3">Registered Volunteers</h5>

          {loading ? (
            <p>Loading volunteers...</p>
          ) : error ? (
            <p style={{ color: 'red' }}>{error}</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-bordered">
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
  {filteredVolunteers.map((volunteer, index) => (
    <tr key={volunteer._id}>
      <td>{(page - 1) * 10 + index + 1}</td>
      <td>{volunteer.name}</td>
      <td>{volunteer.email}</td>
      <td>{volunteer.phone}</td>
      <td>
        {volunteer.status === 'Approved' ? (
          <span className="badge bg-success">Approved</span>
        ) : volunteer.status === 'Cancelled' ? (
          <span className="badge bg-danger">Cancelled</span>
        ) : (
          <>
            <button
              className="btn btn-success btn-sm me-2"
              onClick={() => updateStatus(volunteer._id, 'Approved')}
            >
              Approve
            </button>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => updateStatus(volunteer._id, 'Cancelled')}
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
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '20px',
  },
  pageNumber: {
    margin: '0 15px',
    fontWeight: 'bold',
  },
};

export default VolunteerPage;
