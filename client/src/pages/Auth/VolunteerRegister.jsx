import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import Layout from "../../components/Layout/Layout";

const VolunteerRegister = () => {
  const [volunteer, setVolunteer] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setVolunteer({ ...volunteer, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const { name, email, phone, password, confirmPassword } = volunteer;

    if (!name || !email || !phone || !password || !confirmPassword) {
      toast.error("All fields are required!");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid email format!");
      return false;
    }

    if (phone.length !== 10 || isNaN(phone)) {
      toast.error("Phone number must be 10 digits!");
      return false;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters!");
      return false;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      setLoading(true);
      const res = await axios.post("/api/volunteer/register", volunteer);
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/login");
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout title="Volunteer Registration">
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Volunteer Registration</h2>
          <h6 style={{ textAlign: "center", marginBottom: "20px" }}>
  Please fill in your details to create an account
</h6>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <FaUser style={styles.icon} />
              <input
                type="text"
                name="name"
                value={volunteer.name}
                onChange={handleChange}
                placeholder="Full Name"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <FaEnvelope style={styles.icon} />
              <input
                type="email"
                name="email"
                value={volunteer.email}
                onChange={handleChange}
                placeholder="Email ID"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <FaPhone style={styles.icon} />
              <input
                type="tel"
                name="phone"
                value={volunteer.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <FaLock style={styles.icon} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={volunteer.password}
                onChange={handleChange}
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

            <div style={styles.inputGroup}>
              <FaLock style={styles.icon} />
              <input
                type="password"
                name="confirmPassword"
                value={volunteer.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                required
                style={styles.input}
              />
            </div>

            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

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
    flexDirection: "column",
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    width: "80%",
    maxWidth: "500px",
  },
  form: {
    display: "grid",
    gap: "15px",
    width: "100%",
  },
  title: {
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

export default VolunteerRegister;
