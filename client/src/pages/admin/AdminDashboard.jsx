import React, { useState } from "react";
import Layout from "../../components/Layout/Layout";
import { useAuth } from "../../context/auth";
import { FaUserEdit } from "react-icons/fa";

const getRandomEmoji = () => {
  const emojis = ["😎", "🚀", "👨‍💻", "🤖", "🎯", "🔥", "✨"];
  return emojis[Math.floor(Math.random() * emojis.length)];
};

const AdminDashboard = () => {
  const [auth, setAuth] = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: auth?.user?.name || "",
    email: auth?.user?.email || "",
    phone: auth?.user?.phone || "",
  });

  const handleEdit = () => setIsEditing(true);
  const handleSave = () => {
    setAuth({ user: { ...auth.user, ...formData } });
    setIsEditing(false);
  };
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <Layout title={"Admin Dashboard"}>
      <div style={styles.dashboardContainer}>
        <div style={styles.card}>
          <div style={styles.avatar}>{getRandomEmoji()}</div>
          {isEditing ? (
            <div style={styles.form}>
              <input type="text" name="name" value={formData.name} onChange={handleChange} style={styles.input} />
              <input type="email" name="email" value={formData.email} onChange={handleChange} style={styles.input} />
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} style={styles.input} />
              <button onClick={handleSave} style={styles.saveButton}>Save</button>
            </div>
          ) : (
            <>
              <h2>{auth?.user?.name}</h2>
              <p>Email: {auth?.user?.email}</p>
              <p>Contact: {auth?.user?.phone}</p>
              <button onClick={handleEdit} style={styles.editButton}><FaUserEdit /> Edit</button>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

const styles = {
  dashboardContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "#002244",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    textAlign: "center",
    width: "350px",
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "#007bff",
    color: "#fff",
    fontSize: "2rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 15px",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ddd",
  },
  editButton: {
    background: "#007bff",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    fontSize: "1rem",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    width: "100%",
  },
  saveButton: {
    background: "#28a745",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    fontSize: "1rem",
    cursor: "pointer",
    width: "100%",
  },
};

export default AdminDashboard;
