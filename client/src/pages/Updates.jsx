import React, { useState, useEffect, useCallback } from "react";
import Layout from "../components/Layout/Layout";
import NoticeItem from "../components/NoticeItem";
import UpdateItem from "../components/UpdateItem";
import axios from "axios";

const Updates = () => {
  const [notices, setNotices] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [expandedNoticeIndex, setExpandedNoticeIndex] = useState(null);
  const [expandedUpdateIndex, setExpandedUpdateIndex] = useState(null);

  const API_BASE = "http://localhost:8080/api"; // Change to your deployed base URL in production

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch notices
        const noticeRes = await axios.get(`${API_BASE}/notices/all`);
        setNotices(noticeRes.data || []);

        // Fetch updates
        const updateRes = await axios.get(`${API_BASE}/updates`);
        const activeUpdates = (updateRes.data || []).filter(
          (item) => item.postTo === "student"
        );
        setUpdates(activeUpdates);
      } catch (err) {
        console.error("Error fetching notices/updates:", err);
      }
    };

    fetchData();
  }, []);

  const deleteNotice = useCallback(async (id, type) => {
    try {
      if (type === "update") {
        const res = await axios.delete(`${API_BASE}/updates/${id}`);
        if (res.status === 200) {
          alert("Update deleted successfully!");
          setUpdates((prev) => prev.filter((update) => update._id !== id));
        }
      } else if (type === "notice") {
        const res = await axios.delete(`${API_BASE}/notices/${id}`);
        if (res.status === 200) {
          alert("Notice deleted successfully!");
          setNotices((prev) => prev.filter((notice) => notice._id !== id));
        }
      }
    } catch (error) {
      console.error("Error deleting:", error);
      alert("Something went wrong while deleting.");
    }
  }, []);

  const toggleNoticeExpand = (index) => {
    setExpandedNoticeIndex(expandedNoticeIndex === index ? null : index);
  };

  const toggleUpdateExpand = (index) => {
    setExpandedUpdateIndex(expandedUpdateIndex === index ? null : index);
  };

  return (
    <Layout title="Updates - Smart Campus Recruitment System">
      <div className="notice-header">
        <h1>Stay Updated</h1>
        <p>Get the latest news and important announcements</p>
      </div>

      {/* TPO Updates Section */}
      <div className="notice-container">
        <h1 className="notice-title">📌 Updates from TPO</h1>
        {updates.length > 0 ? (
          <div className="notice-scroll-container">
            <div className="notice-flex">
              {updates.map((item, index) => (
                <UpdateItem
                  key={item._id}
                  item={item}
                  index={index}
                  expandedIndex={expandedUpdateIndex}
                  toggleExpand={toggleUpdateExpand}
                  deleteNotice={deleteNotice}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="no-notice">No active TPO updates available.</p>
        )}
      </div>

      {/* Company Notices Section */}
      <div className="notice-container">
        <h1 className="notice-title">📢 Company Notices</h1>
        {notices.length > 0 ? (
          <div className="notice-scroll-container">
            <div className="notice-flex">
              {notices.map((item, index) => (
                <NoticeItem
                  key={item._id}
                  item={item}
                  index={index}
                  expandedIndex={expandedNoticeIndex}
                  toggleExpand={toggleNoticeExpand}
                  deleteNotice={deleteNotice}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="no-notice">No company notices available.</p>
        )}
      </div>

      <style>{`
        .notice-container {
          max-width: 900px;
          margin: auto;
          padding: 20px;
        }

        .notice-header {
          text-align: center;
          padding: 100px 20px;
          color: white;
          background: linear-gradient(to right, rgb(18, 59, 148), #1e3a8a);
          border-radius: 8px;
          margin: 20px;
        }

        .notice-title {
          font-size: 22px;
          font-weight: 600;
          margin-bottom: 15px;
          color: #222;
        }

        .notice-scroll-container {
          overflow-x: auto;
          padding: 10px;
          white-space: nowrap;
          transition: all 0.3s ease-in-out;
          min-height: 250px;
        }

        .notice-flex {
          display: flex;
          flex-wrap: nowrap;
          gap: 15px;
        }

        .notice-item {
          min-width: 280px;
          flex: 0 0 auto;
          border-left: 5px solid #1a237e;
          padding: 15px;
          border-radius: 8px;
          background: #fdfdfd;
          box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease-in-out;
        }

        .notice-item.expanded {
          min-width: 400px;
          min-height: 250px;
          flex-grow: 1;
        }

        .notice-item:hover {
          transform: scale(1.02);
          box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.2);
        }

        .notice-icon {
          color: #1a237e;
          margin-bottom: 8px;
        }

        .button-group {
          display: flex;
          justify-content: space-between;
          margin-top: 10px;
        }

        .view-btn {
          background: #007bff;
          color: white;
          padding: 8px 12px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: background 0.3s ease;
        }

        .view-btn:hover {
          background: #0056b3;
        }

        .no-notice {
          text-align: center;
          font-size: 1rem;
          color: #666;
          margin-top: 20px;
        }
      `}</style>
    </Layout>
  );
};

export default Updates;