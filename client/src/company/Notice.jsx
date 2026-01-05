import React, { useState, useEffect, useCallback } from "react";
import Layoutc from "../components/Layoutc/Layout";
import { useCompany } from "../context/CompanyContext";
import axios from "axios";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHeading, faFileAlt, faBuilding, faUser,
  faPaperPlane, faCheckCircle, faTimesCircle,
  faTrashAlt, faCalendar, faEye
} from '@fortawesome/free-solid-svg-icons';

const Notice = () => {
  const { company } = useCompany();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    company: "",
    from: "",
  });

  const [notices, setNotices] = useState([]);
  const [loadingNotices, setLoadingNotices] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [noticeToDeleteId, setNoticeToDeleteId] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [loadingCompany, setLoadingCompany] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [previewDates, setPreviewDates] = useState({ postDate: null, expiryDate: null });
  const [posting, setPosting] = useState(false); // to disable form submit during post

  // Fetch notices based on company name
  const fetchNotices = useCallback(async () => {
    if (!formData.company) return;

    setLoadingNotices(true);
    try {
      const res = await axios.get(`/api/notices/all?company=${encodeURIComponent(formData.company)}`);
      // Sort descending by date
      const sorted = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
      setNotices(sorted);
    } catch (err) {
      console.error("Error fetching notices:", err);
      setErrorMessage("Failed to load notices. Please try again later.");
      setTimeout(() => setErrorMessage(""), 4000);
    } finally {
      setLoadingNotices(false);
    }
  }, [formData.company]);

  // Set company name once company context updates
  useEffect(() => {
    if (company) {
      const companyName = company.companyName || company.name || "";
      setFormData((prev) => ({ ...prev, company: companyName }));
      setLoadingCompany(false);
    }
  }, [company]);

  // Fetch notices when company is set
  useEffect(() => {
    if (formData.company) {
      fetchNotices();
    }
  }, [fetchNotices, formData.company]);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = formData.title.trim();
    const content = formData.content.trim();
    const companyName = formData.company.trim();
    const from = formData.from.trim();

    if (![title, content, companyName, from].every(Boolean)) {
      alert("Please fill in all fields.");
      return;
    }

    if (!companyName) {
      alert("No company is signed in.");
      return;
    }

    const postDate = new Date();
    const expiryDate = new Date(postDate);
    expiryDate.setDate(expiryDate.getDate() + 15);

    setPreviewDates({ postDate, expiryDate });
    setShowPreviewModal(true);
  };

  const confirmPostNotice = async () => {
    setPosting(true);
    try {
      const { title, content, company, from } = formData;
      const postDate = new Date();
      const expiryDate = new Date(postDate);
      expiryDate.setDate(expiryDate.getDate() + 15);

      const newNotice = {
        title: title.trim(),
        content: content.trim(),
        company: company.trim(),
        from: from.trim(),
        date: postDate.toLocaleString(),
        expiry: expiryDate.toLocaleDateString(),
      };

      const res = await axios.post("/api/notices/add", newNotice);
      setNotices(prev => [res.data, ...prev]);
      setFormData({ title: "", content: "", company: company || "", from: "" });
      setSuccessMessage("Notice posted successfully!");
      setErrorMessage("");
      setShowPreviewModal(false);

      // Clear success message after 4 seconds
      setTimeout(() => setSuccessMessage(""), 4000);
    } catch (err) {
      console.error("Error posting notice:", err);
      setErrorMessage("Error posting the notice. Please try again.");
      setTimeout(() => setErrorMessage(""), 4000);
    } finally {
      setPosting(false);
    }
  };

  const handleDeleteClick = useCallback((id) => {
    setNoticeToDeleteId(id);
    setShowDeleteModal(true);
  }, []);

  const confirmDelete = async () => {
    try {
      await axios.delete(`/api/notices/${noticeToDeleteId}`);
      setNotices((prev) => prev.filter((n) => n._id !== noticeToDeleteId));
      setShowDeleteModal(false);
    } catch (err) {
      console.error("Error deleting notice:", err);
      setErrorMessage("Error deleting notice. Please try again.");
      setTimeout(() => setErrorMessage(""), 4000);
    }
  };

  const closeModalOnEscOrClickOutside = useCallback((e) => {
    if (e.key === "Escape") {
      setShowPreviewModal(false);
      setShowDeleteModal(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", closeModalOnEscOrClickOutside);
    return () => document.removeEventListener("keydown", closeModalOnEscOrClickOutside);
  }, [closeModalOnEscOrClickOutside]);

  return (
    <Layoutc title="Notice - Smart Campus Recruitment System">
      <div className="notice-header">
        <h1>Company Notices</h1>
        <p>Post, view, and manage important company updates here</p>
      </div>

      <div className="notice-container">
        <div className="notice-form">
          <h2>Post Notice</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="title"><FontAwesomeIcon icon={faHeading} /> Notice Title</label>
            <input
              id="title"
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter notice title"
              disabled={posting}
            />

            <label htmlFor="content"><FontAwesomeIcon icon={faFileAlt} /> Notice Content</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Enter notice content"
              disabled={posting}
            />

            <label htmlFor="company"><FontAwesomeIcon icon={faBuilding} /> Company Name</label>
            <input
              id="company"
              type="text"
              name="company"
              value={formData.company}
              placeholder={loadingCompany ? "Loading..." : "Company Name"}
              readOnly
              disabled
            />

            <label htmlFor="from"><FontAwesomeIcon icon={faUser} /> From (Posted By)</label>
            <input
              id="from"
              type="text"
              name="from"
              value={formData.from}
              onChange={handleChange}
              placeholder="Enter your name"
              disabled={posting}
            />

            <button type="submit" disabled={posting}>
              <FontAwesomeIcon icon={faPaperPlane} /> {posting ? "Posting..." : "Post Notice"}
            </button>
          </form>
        </div>

        {successMessage && <div className="success-message" role="alert">{successMessage}</div>}
        {errorMessage && <div className="error-message" role="alert">{errorMessage}</div>}

        <div className="notice-list">
          <h2>All Notices</h2>
          {loadingNotices ? (
            <p>Loading notices...</p>
          ) : notices.length === 0 ? (
            <p>No notices posted yet.</p>
          ) : (
            notices.map((notice) => (
              <div key={notice._id} className="notice-item">
                <h3>{notice.title}</h3>
                <p>{notice.content}</p>
                <p><FontAwesomeIcon icon={faUser} /> From: {notice.from}</p>
                <p><FontAwesomeIcon icon={faBuilding} /> Company: {notice.company}</p>
                <p><FontAwesomeIcon icon={faCalendar} /> Posted on: {notice.date}</p>
                <p><strong>Expires on:</strong> {notice.expiry}</p>
                <button className="delete-btn" onClick={() => handleDeleteClick(notice._id)} aria-label={`Delete notice titled ${notice.title}`}>
                  <FontAwesomeIcon icon={faTrashAlt} /> Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Preview Modal */}
      {showPreviewModal && (
        <div
          className="preview-modal"
          onClick={() => setShowPreviewModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="previewModalTitle"
          tabIndex={-1}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 id="previewModalTitle"><FontAwesomeIcon icon={faEye} /> Preview Notice</h3>
            <p><strong>Title:</strong> {formData.title}</p>
            <p><strong>Content:</strong> {formData.content}</p>
            <p><strong>From:</strong> {formData.from}</p>
            <p><strong>Company:</strong> {formData.company}</p>
            <p><strong>Post Date:</strong> {previewDates.postDate?.toLocaleString()}</p>
            <p><strong>Expiry Date:</strong> {previewDates.expiryDate?.toLocaleDateString()}</p>
            <div className="modal-actions">
              <button onClick={confirmPostNotice} className="confirm-btn" disabled={posting}>
                <FontAwesomeIcon icon={faCheckCircle} /> Confirm Post
              </button>
              <button onClick={() => setShowPreviewModal(false)} className="cancel-btn" disabled={posting}>
                <FontAwesomeIcon icon={faTimesCircle} /> Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div
          className="preview-modal"
          onClick={() => setShowDeleteModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="deleteModalTitle"
          tabIndex={-1}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3 id="deleteModalTitle">Are you sure you want to delete this notice?</h3>
            <div className="modal-actions">
              <button onClick={confirmDelete} className="confirm-btn">
                <FontAwesomeIcon icon={faCheckCircle} /> Yes, Delete
              </button>
              <button onClick={() => setShowDeleteModal(false)} className="cancel-btn">
                <FontAwesomeIcon icon={faTimesCircle} /> Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Inline Styles */}
      <style>{`
        .notice-header {
          text-align: center;
          padding: 80px 20px;
          background: linear-gradient(to right, #123b94, #1e3a8a);
          color: white;
          border-radius: 12px;
          margin: 30px 20px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
        }
        .notice-container {
          max-width: 900px;
          margin: auto;
          padding: 20px;
        }
        .notice-form {
          background: #f9f9f9;
          padding: 20px;
          border-radius: 10px;
          margin-top: 20px;
          box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.1);
        }
        .notice-form input, .notice-form textarea {
          width: 100%;
          padding: 12px;
          margin: 5px 0 15px;
          border-radius: 5px;
          border: 1px solid #ccc;
          font-size: 1rem;
        }
        .notice-form button {
          width: 100%;
          padding: 12px;
          background: #1a237e;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1.1rem;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        .notice-form button:disabled {
          background: #666;
          cursor: not-allowed;
        }
        .notice-form button:hover:not(:disabled) {
          background: #3949ab;
        }
        .notice-list {
          margin-top: 40px;
        }
        .notice-item {
          background: white;
          padding: 20px;
          margin-bottom: 20px;
          border-radius: 10px;
          box-shadow: 0px 2px 8px rgba(0,0,0,0.1);
          position: relative;
        }
        .notice-item h3 {
          margin-bottom: 8px;
          color: #1a237e;
        }
        .notice-item p {
          margin: 4px 0;
          color: #333;
        }
        .delete-btn {
          position: absolute;
          top: 20px;
          right: 20px;
          background: #e53935;
          color: white;
          border: none;
          padding: 6px 10px;
          border-radius: 5px;
          cursor: pointer;
          transition: background 0.3s ease;
        }
        .delete-btn:hover {
          background: #b71c1c;
        }
        .success-message, .error-message {
          margin-top: 20px;
          padding: 12px;
          border-radius: 8px;
          max-width: 900px;
          margin-left: auto;
          margin-right: auto;
          text-align: center;
          font-weight: 600;
        }
        .success-message {
          background-color: #d4edda;
          color: #155724;
        }
        .error-message {
          background-color: #f8d7da;
          color: #721c24;
        }
        .preview-modal {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0,0,0,0.6);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }
        .modal-content {
          background: white;
          padding: 30px 25px;
          border-radius: 12px;
          width: 400px;
          max-width: 90%;
          box-shadow: 0 6px 15px rgba(0,0,0,0.3);
          text-align: center;
        }
        .modal-actions {
          margin-top: 25px;
          display: flex;
          justify-content: space-around;
        }
        .confirm-btn {
          background: #1a237e;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background 0.3s ease;
        }
        .confirm-btn:hover {
          background: #3949ab;
        }
        .cancel-btn {
          background: #ccc;
          color: #333;
          border: none;
          padding: 10px 20px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: background 0.3s ease;
        }
        .cancel-btn:hover {
          background: #999;
          color: white;
        }
      `}</style>
    </Layoutc>
  );
};

export default Notice;