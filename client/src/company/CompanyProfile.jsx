import React, { useState, useEffect } from "react";
import axios from "axios";
import Layoutc from "../components/Layoutc/Layout";
import { useAuth } from "../context/auth";
import { FaUserEdit } from "react-icons/fa";
import Swal from 'sweetalert2';

const CompanyProfile = () => {
  const [auth, setAuth] = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  const [companyData, setCompanyData] = useState({
    name: "",
    email: "",
    companyName: "",
    website: "",
    phone: "",
    hrName: "",
  });

  // 👇 Moved outside useEffect so we can reuse it
  const fetchCompanyData = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:8080/api/v1/auth/company/profile",
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );

      if (data?.success) {
        setCompanyData({
          name: data.company.name || "",
          email: data.company.email || "",
          companyName: data.company.companyName || "",
          website: data.company.website || "",
          phone: data.company.phone || "",
          hrName: data.company.hrName || "",
        });
      }
    } catch (error) {
      console.error("Error fetching company profile:", error);
    }
  };

  useEffect(() => {
    if (auth?.token) {
      fetchCompanyData();
    }
  }, [auth?.token]);

  const handleChange = (e) => {
    setCompanyData({ ...companyData, [e.target.name]: e.target.value });
  };
  const handleSave = async () => {
    try {
      const { data } = await axios.put(
        "http://localhost:8080/api/v1/auth/company/profile",
        companyData,
        {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );
  
      if (data?.success) {
        // ✅ Update context and localStorage both
        setAuth((prev) => {
          const updatedAuth = { ...prev, user: data.user };
          localStorage.setItem("auth", JSON.stringify(updatedAuth));
          return updatedAuth;
        });
  
        await fetchCompanyData();
        setIsEditing(false);
        //alert("Company profile updated successfully!");
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Company Profile updated successfully!',
          confirmButtonColor: '#28a745',
        });
      } else {
        alert(data?.message || "Update failed");
      }
    } catch (error) {
      console.error("Save error:", error);
      alert("An error occurred while saving.");
    }
  };
  
  
  return (
    <Layoutc title="Company Profile">
      <div style={styles.dashboardContainer}>
        <div style={styles.profileCard}>
          <div style={styles.profileHeader}>
            <div style={styles.avatar}>
              {companyData.companyName?.charAt(0) || companyData.name?.charAt(0)}
            </div>
            <h2 style={styles.userName}>
              {companyData.companyName || companyData.name}
            </h2>
          </div>

          <div style={styles.profileDetails}>
            {renderField("Company Name", "companyName", companyData.companyName, isEditing, handleChange)}
            {renderField("HR Name", "hrName", companyData.hrName, isEditing, handleChange)}
            {renderField("Email", "email", companyData.email, false)}
            {renderField("Phone", "phone", companyData.phone, isEditing, handleChange)}
            {renderField("Website", "website", companyData.website, isEditing, handleChange)}
          </div>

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
    </Layoutc>
  );
};

const renderField = (label, name, value, isEditable, handleChange = () => {}) => (
  <div style={styles.detailItem}>
    <span>{label}:</span>
    {isEditable ? (
      <input
        type="text"
        name={name}
        value={value}
        onChange={handleChange}
        style={styles.inputField}
      />
    ) : (
      <p>{value || "N/A"}</p>
    )}
  </div>
);

const styles = {
  dashboardContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#007bff",
    color: "black",
  },
  profileCard: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    width: "400px",
    textAlign: "center",
  },
  profileHeader: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "20px",
  },
  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "#0056b3",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "2rem",
    fontWeight: "bold",
  },
  userName: {
    marginTop: "10px",
    fontSize: "1.5rem",
    fontWeight: "bold",
  },
  profileDetails: {
    textAlign: "left",
    marginTop: "10px",
  },
  detailItem: {
    display: "flex",
    justifyContent: "space-between",
    background: "#f1f1f1",
    padding: "8px 12px",
    borderRadius: "6px",
    marginBottom: "8px",
  },
  inputField: {
    border: "1px solid #ccc",
    padding: "5px",
    borderRadius: "5px",
    width: "60%",
  },
  editButton: {
    background: "#0056b3",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    fontSize: "1rem",
    cursor: "pointer",
    marginTop: "15px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  saveButton: {
    background: "#28a745",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    fontSize: "1rem",
    cursor: "pointer",
    marginTop: "15px",
  },
};

export default CompanyProfile;
