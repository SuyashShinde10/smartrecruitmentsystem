import React, { useState, useEffect } from "react";
import { Trash } from "lucide-react";
import Sidebar from "./Sidebar";
import TpoHeader from "./TpoHeader";
import axios from "axios";

// Set Axios base URL globally
axios.defaults.baseURL = "http://localhost:8080";

const AdminUpdates = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [postTo, setPostTo] = useState("student"); // default to a valid option

  const [updates, setUpdates] = useState([]); // store all updates
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch updates initially
  useEffect(() => {
    fetchUpdates();
  }, []);

  const fetchUpdates = async () => {
    try {
      const res = await axios.get("/api/updates");
      setUpdates(res.data);
    } catch (error) {
      console.error("Error fetching updates:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      setError("Both title and content are required.");
      clearErrorAfterDelay();
      return;
    }

    setIsSubmitting(true);

    const now = Date.now();
    const expiryDate = new Date(now + 15 * 24 * 60 * 60 * 1000); // 15 days later

    const newUpdate = {
      title,
      content,
      postTo,
      expiry: expiryDate.toISOString(),
    };

    try {
      const res = await axios.post("/api/updates", newUpdate);
      setSuccessMessage("Update posted successfully!");
      setTitle("");
      setContent("");
      setPostTo("all");
      setError(null);
      setUpdates((prev) => [...prev, res.data]); // add new update to list
    } catch (error) {
      console.error("Error posting update:", error);
      setError("Failed to post the update. Please try again.");
      setSuccessMessage("");
    } finally {
      setIsSubmitting(false);
      clearSuccessAfterDelay();
      clearErrorAfterDelay();
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/updates/${id}`);
      setUpdates((prev) => prev.filter((update) => update._id !== id));
    } catch (error) {
      console.error("Error deleting update:", error);
    }
  };

  const clearSuccessAfterDelay = () => {
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const clearErrorAfterDelay = () => {
    setTimeout(() => setError(""), 3000);
  };

  return (
    <div style={styles.dashboardContainer}>
      <Sidebar />
      <div style={styles.mainContent}>
        <TpoHeader />
        <h3 style={styles.sectionTitle}>Admin Updates</h3>

        {successMessage && <div style={styles.success}>{successMessage}</div>}
        {error && <div style={styles.error}>{error}</div>}

        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <h5>Create New Update</h5>
          </div>
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              placeholder="Enter update title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
              style={styles.input}
            />
            <textarea
              placeholder="Enter update content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              style={styles.textarea}
            ></textarea>

<select
  value={postTo}
  onChange={(e) => setPostTo(e.target.value)}
  style={styles.select}
>
  <option value="volunteer">Post to Volunteers</option>
  <option value="student">Post to Students</option>
  <option value>None</option>
</select>


            <button
              type="submit"
              style={styles.button}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Posting..." : "Post Update"}
            </button>
          </form>
        </div>

        {/* List of Updates */}
        <div style={{ marginTop: "30px" }}>
          <h4 style={{ marginBottom: "10px" }}>Posted Updates</h4>
          {updates.map((update) => (
            <div key={update._id} style={styles.updateCard}>
              <div style={styles.updateCardHeader}>
                <h5 style={{ margin: 0 }}>{update.title}</h5>
                <button
                  onClick={() => handleDelete(update._id)}
                  style={styles.deleteButton}
                >
                  <Trash size={18} />
                </button>
              </div>
              <p style={styles.updateContent}>{update.content}</p>
              <div style={styles.updateFooter}>
                <small>Posted to: {update.postTo}</small>
                <small>Expiry: {new Date(update.expiry).toLocaleDateString()}</small>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

// Styles
const styles = {
  dashboardContainer: {
    display: "flex",
  },
  mainContent: {
    marginLeft: "260px",
    padding: "20px",
    width: "100%",
    backgroundColor: "#F4F6F9",
    minHeight: "100vh",
    color: "#192A56",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    marginTop: "20px",
    color: "#192A56",
  },
  card: {
    background: "white",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    marginTop: "20px",
  },
  cardHeader: {
    fontWeight: "bold",
    marginBottom: "10px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  textarea: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    minHeight: "80px",
  },
  select: {
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    background: "white",
    cursor: "pointer",
  },
  button: {
    backgroundColor: "#27AE60",
    color: "white",
    padding: "10px",
    borderRadius: "5px",
    cursor: "pointer",
    border: "none",
  },
  success: {
    color: "green",
    fontSize: "14px",
    marginBottom: "10px",
  },
  error: {
    color: "red",
    fontSize: "14px",
    marginBottom: "10px",
  },
  updateCard: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
  },
  updateCardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },
  updateContent: {
    marginBottom: "10px",
    color: "#555",
  },
  updateFooter: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "12px",
    color: "#888",
  },
  deleteButton: {
    background: "none",
    border: "none",
    color: "#E74C3C",
    cursor: "pointer",
  },
};

export default AdminUpdates;
