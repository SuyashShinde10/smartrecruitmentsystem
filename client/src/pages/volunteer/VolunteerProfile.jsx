import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/auth";
import VolunteerHeader from "./VolunteerHeader";
import Footer from "./Footer"; 
import { FaUserEdit } from "react-icons/fa";
import Swal from 'sweetalert2';


const VolunteerProfile = () => {
  const [auth] = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  const [volunteerData, setVolunteerData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  // Fetch volunteer profile
  const fetchVolunteerData = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:8080/api/volunteer/profile",
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );
      if (data?.success) {
        setVolunteerData({
          name: data.volunteer.name,
          email: data.volunteer.email,
          phone: data.volunteer.phone,
        });
      }
    } catch (error) {
      console.error("Error fetching volunteer profile:", error.response?.data || error.message);
    }
  };

  // Save updated profile
  const handleSave = async () => {
    try {
      const { data } = await axios.put(
        "http://localhost:8080/api/volunteer/profile",
        volunteerData,
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );
      if (data?.success) {
       // alert("Profile updated successfully!");
       Swal.fire({
        icon: 'success',
        title: 'Success',
        text: 'Profile updated successfully!',
        confirmButtonColor: '#28a745',
      });
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Error updating volunteer profile:", error.response?.data || error.message);
    }
  };

  // Handle input change
  const handleChange = (e) => {
    setVolunteerData({ ...volunteerData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (auth?.token) fetchVolunteerData();
  }, [auth?.token]);

  return (
    <>
      <VolunteerHeader />
      <div style={{ width: "100%" }}>
        <div
          style={{
           
            textAlign: "center",
            padding: "100px 20px",
            color: "white",
            background: "linear-gradient(to right, rgb(18, 59, 148), #1e3a8a)",
            borderRadius: "8px",
            margin: "20px",
          }}
        >
          <h2>My Volunteer Profile</h2>
          <p>Edit and manage your personal information</p>
        </div>

        <div style={styles.container}>
          <div style={styles.card}>
            {renderField("Name", "name", volunteerData.name, isEditing, handleChange)}
            {renderField("Email", "email", volunteerData.email, isEditing, handleChange)}
            {renderField("Phone", "phone", volunteerData.phone, isEditing, handleChange)}

            {isEditing ? (
              <button style={styles.saveButton} onClick={handleSave}>
                Save
              </button>
            ) : (
              <button style={styles.editButton} onClick={() => setIsEditing(true)}>
                <FaUserEdit /> Edit Profile
              </button>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

// Render each field
const renderField = (label, name, value, isEditable, handleChange = () => {}) => (
  <div style={styles.detailItem}>
    <label style={styles.label}>{label}:</label>
    {isEditable ? (
      <input
        type="text"
        name={name}
        value={value}
        onChange={handleChange}
        style={styles.input}
      />
    ) : (
      <p>{value || "N/A"}</p>
    )}
  </div>
);

// Styles
const styles = {
  container: {
    padding: "40px 20px",
    display: "flex",
    justifyContent: "center",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    maxWidth: "500px",
    width: "100%",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  detailItem: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    alignItems: "center",
  },
  label: {
    fontWeight: "bold",
    width: "30%",
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "65%",
  },
  editButton: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "10px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  saveButton: {
    backgroundColor: "#28a745",
    color: "#fff",
    padding: "10px 15px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
};

export default VolunteerProfile;
