import React, { useEffect, useState } from 'react';
import VolunteerHeader from "./VolunteerHeader";
import Footer from "./Footer";
import { FaCheck } from "react-icons/fa";

const VolunteerNotice = () => {
  const [notices, setNotices] = useState([]);
  const [readNotices, setReadNotices] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const response = await fetch('/api/updates'); // Correct API path
        const data = await response.json();
        const volunteerNotices = data.filter(notice => notice.postTo === 'volunteer');
        setNotices(volunteerNotices);

        // Load read notices from localStorage
        const storedReadNotices = JSON.parse(localStorage.getItem('readNotices')) || {};
        setReadNotices(storedReadNotices);
      } catch (error) {
        console.error('Failed to fetch notices:', error);
      }
    };

    fetchNotices();
  }, []);

  const handleMarkAsRead = (id) => {
    setReadNotices(prev => {
      const updated = { ...prev, [id]: true };
      localStorage.setItem('readNotices', JSON.stringify(updated)); // Save to localStorage
      return updated;
    });
  };

  const filteredNotices = notices.filter(notice =>
    notice.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    notice.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <VolunteerHeader />

      {/* Embedded CSS */}
      <style>{`
        .banner {
          background: linear-gradient(to right, rgb(18, 59, 148), #1e3a8a);
          padding: 60px 0;
          text-align: center;
          color: white;
          border-radius: 10px;
          margin: 20px 0;
        }
        .banner-title {
          font-size: 2.8rem;
          font-weight: bold;
          letter-spacing: 1px;
        }
        .search-input {
          border-radius: 30px;
          padding: 12px 20px;
          font-size: 1rem;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          border: 1px solid #ccc;
          transition: all 0.3s;
        }
        .search-input:focus {
          border-color: #1e3a8a;
          box-shadow: 0 4px 8px rgba(18, 59, 148, 0.2);
        }
        .notice-card {
          border-radius: 12px;
          transition: transform 0.3s, box-shadow 0.3s;
          animation: fadeIn 0.8s ease forwards;
          opacity: 0;
        }
        .notice-card:hover {
          transform: scale(1.02);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }
        .mark-as-read-btn {
          border: none;
          background: none;
          color: #1e3a8a;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
        }
        .mark-as-read-btn:hover {
          color: #0a58ca;
          transform: scale(1.05);
        }
        .empty-state {
          text-align: center;
          margin-top: 80px;
        }
        .empty-image {
          max-width: 300px;
          opacity: 0.7;
        }
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
      `}</style>

      {/* Banner */}
      <div className="container-fluid">
        <div className="banner">
          <h2 className="banner-title">My Tasks</h2>
        </div>
      </div>

      {/* Search Box */}
      <div className="container mb-4">
        <input
          type="text"
          placeholder="Search notifications..."
          className="form-control search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Notices */}
      <div className="container">
        {filteredNotices.length > 0 ? (
          filteredNotices.map(notice => (
            <div key={notice._id} className="card mb-3 shadow-sm notice-card">
              <div className="card-body d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="card-title fw-bold">{notice.title}</h5>
                  <p className="card-text">{notice.content}</p>
                </div>
                <div className="text-end">
                  <p className="text-muted small">{formatTimeAgo(notice.createdAt)}</p>
                  {!readNotices[notice._id] ? (
                    <button
                      className="mark-as-read-btn"
                      onClick={() => handleMarkAsRead(notice._id)}
                    >
                      Mark as read
                    </button>
                  ) : (
                    <FaCheck color="green" size={22} style={{ transition: 'all 0.3s', marginTop: '5px' }} />
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="No notices"
              className="empty-image mb-4"
            />
            <h5>No notices found!</h5>
            <p className="text-muted">You're all caught up. 🎉</p>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

// Helper to format time ago
function formatTimeAgo(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now - date;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`;
  if (diffDays === 1) return `1 day ago`;
  return `${diffDays} days ago`;
}

export default VolunteerNotice;
