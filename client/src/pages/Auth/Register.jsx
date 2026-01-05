import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaIdCard,
  FaBuilding,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [registrationno, setRegistrationNo] = useState("");
  const [branch, setBranch] = useState(""); // ✅ Added branch state
  const [answer, setAnswer] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [academicYear, setAcademicYear] = useState("");
const [resume, setResume] = useState(null);

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
  
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("registrationno", registrationno);
      formData.append("branch", branch);
      formData.append("answer", answer);
      formData.append("password", password);
      formData.append("academicYear", academicYear);
      if (resume) formData.append("resume", resume);
  
      const res = await axios.post("/api/v1/auth/register", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
  
      if (res && res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <Layout title={"Register - Smart Campus"}>
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Create Your Account</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            {/* Full Name */}
            <div style={styles.inputGroup}>
              <FaUser style={styles.icon} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                required
                style={styles.input}
              />
            </div>

            {/* Email */}
            <div style={styles.inputGroup}>
              <FaEnvelope style={styles.icon} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                required
                style={styles.input}
              />
            </div>

            {/* Phone Number */}
            <div style={styles.inputGroup}>
              <FaPhone style={styles.icon} />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                required
                style={styles.input}
              />
            </div>

            {/* Registration No. */}
            <div style={styles.inputGroup}>
              <FaIdCard style={styles.icon} />
              <input
                type="text"
                value={registrationno}
                onChange={(e) => setRegistrationNo(e.target.value)}
                placeholder="Registration No"
                required
                style={styles.input}
              />
            </div>

            {/* Branch */}
            <div style={styles.inputGroup}>
              <FaBuilding style={styles.icon} />
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="Branch"
                required
                style={styles.input}
              />
            </div>

          {/* Academic Year */}
<div style={styles.inputGroup}>
  <FaIdCard style={styles.icon} />
  <input
    type="text"
    value={academicYear}
    onChange={(e) => setAcademicYear(e.target.value)}
    placeholder="Academic Year (e.g., 2024,2025)"
    required
    style={styles.input}
  />
</div>

{/* Resume Upload */}
<div style={styles.inputGroup}>
  <FaIdCard style={styles.icon} />
  <input
    type="file"
    accept=".pdf,.doc,.docx"
    onChange={(e) => setResume(e.target.files[0])}
    required
    style={styles.input}
  />
</div>

            
            {/* Security Question */}
            <div style={styles.inputGroup}>
              <FaIdCard style={styles.icon} />
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Enter College Name"
                required
                style={styles.input}
              />
            </div>

            {/* Password */}
            <div style={styles.inputGroup}>
              <FaLock style={styles.icon} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                style={styles.input}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                style={styles.toggle}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            {/* Confirm Password */}
            <div style={styles.inputGroup}>
              <FaLock style={styles.icon} />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                required
                style={styles.input}
              />
            </div>

            {/* Register Button */}
            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

// ✅ Inline Styles
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f4f4f4",
  },
  card: {
    display: "flex",
    flexDirection: "row", // ✅ Horizontal Layout
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    width: "80%",
    maxWidth: "900px",
  },
  form: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "15px",
    width: "100%",
  },
  title: {
    gridColumn: "span 2",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "15px",
  },
  inputGroup: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ccc",
    borderRadius: "5px",
    padding: "10px",
    backgroundColor: "#f9f9f9",
  },
  icon: {
    marginRight: "10px",
    color: "#555",
  },
  input: {
    width: "100%",
    border: "none",
    outline: "none",
    fontSize: "16px",
    backgroundColor: "transparent",
  },
  toggle: {
    marginLeft: "auto",
    cursor: "pointer",
    color: "#555",
  },
  button: {
    gridColumn: "span 2",
    padding: "12px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#fff",
    backgroundColor: "#007bff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    transition: "background 0.3s",
  },
};

export default Register;
