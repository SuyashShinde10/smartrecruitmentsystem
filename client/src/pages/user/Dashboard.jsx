import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "../../components/Layout/Layout";
import { useAuth } from "../../context/auth";
import { FaUserEdit } from "react-icons/fa";
import { useStudentContext } from "../../context/StudentContext";
import Swal from 'sweetalert2';


const Dashboard = () => {
  const [auth, setAuth] = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const { setStudentInfo } = useStudentContext();


  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    registrationno: "",
    branch: "",
    academicYear: "",
    resume: null,
  });

  useEffect(() => {
    if (auth?.user) {
      const updatedData = {
        name: auth.user.name || "",
        email: auth.user.email || "",
        phone: auth.user.phone || "",
        registrationno: auth.user.registrationno || "",
        branch: auth.user.branch || "",
        academicYear: auth.user.academicYear || "",
        resume: auth.user.resume || null,
      };
  
      setUserData(updatedData);
  
      // Also update student context and localStorage
      const contextData = {
        name: updatedData.name,
        email: updatedData.email,
        branch: updatedData.branch,
        academicYear: updatedData.academicYear,
      };
  
      setStudentInfo(contextData);
      localStorage.setItem("studentInfo", JSON.stringify(contextData));
    }
  }, [auth]);
  

  const handleChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setUserData({ ...userData, resume: e.target.files[0] });
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append("name", userData.name);
      formData.append("email", userData.email);
      formData.append("phone", userData.phone);
      formData.append("registrationno", userData.registrationno);
      formData.append("branch", userData.branch);
      formData.append("academicYear", userData.academicYear);

      if (userData.resume instanceof File) {
        formData.append("resume", userData.resume);
      }

      const { data } = await axios.put(
        "http://localhost:8080/api/v1/auth/profile",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${auth?.token}`,
          },
        }
      );

      if (data?.success) {
        setAuth({ ...auth, user: data.user });
        setUserData({
          name: data.user.name || "",
          email: data.user.email || "",
          phone: data.user.phone || "",
          registrationno: data.user.registrationno || "",
          branch: data.user.branch || "",
          academicYear: data.user.academicYear || "",
          resume: data.user.resume || null,
        });

        
      // Store updated user data in localStorage(added)
      localStorage.setItem("user", JSON.stringify(data.user));


        setIsEditing(false);
        //alert("Profile updated successfully!");
        Swal.fire({
          icon: 'success',
          title: 'Success',
          text: 'Profile updated successfully!',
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
    <Layout title="Dashboard">
      <div style={styles.dashboardContainer}>
        <div style={styles.profileCard}>
          <div style={styles.profileHeader}>
            <div style={styles.avatar}>{userData.name?.charAt(0)}</div>
            <h2 style={styles.userName}>{userData.name}</h2>
          </div>

          <div style={styles.profileDetails}>
            {renderField("Name", "name", userData.name, isEditing, handleChange)}
            {renderField("Email", "email", userData.email, false)}
            {renderField("Phone", "phone", userData.phone, isEditing, handleChange)}
            {renderField("Registration No", "registrationno", userData.registrationno, isEditing, handleChange)}
            {renderField("Branch", "branch", userData.branch, isEditing, handleChange)}
            {renderField("Academic Year", "academicYear", userData.academicYear, isEditing, handleChange)}

            <div style={styles.detailItem}>
              <span>Resume:</span>
              {isEditing ? (
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  style={styles.inputField}
                />
              ) : userData.resume ? (
                <a
                  href={`http://localhost:8080${userData.resume}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Resume
                </a>
              ) : (
                <p>No Resume Uploaded</p>
              )}
            </div>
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
    </Layout>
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
      <p>{value}</p>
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

export default Dashboard;
//context dashbrd