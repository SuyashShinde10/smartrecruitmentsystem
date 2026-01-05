import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
  FaBuilding,
  FaEnvelope,
  FaLock,
  FaPhone,
  FaIdCard,
  FaIndustry,
  FaEye,
  FaEyeSlash,
  FaUserTie,  // ✅ Added FaUserTie
  FaGlobe     // ✅ Added FaGlobe

} from "react-icons/fa";
import Layout from "../../components/Layout/Layout";

const CompanyRegister = () => {
  const [company, setCompany] = useState({
    email: "",
    companyName: "", // ✅ Include this
    phone: "",
    website: "",
    phoneno: "",
    hrName: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  /*const handleChange = (e) => {
    setCompany({ ...company, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (company.password !== company.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("/api/company/register", company);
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
  };*/
  const validateForm = () => {
    const { email, phone, website, hrName, password, confirmPassword } = company;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Invalid email format");
      return false;
    }

    // Phone number validation (10 digits)
    if (!/^\d{10}$/.test(phone)) {
      toast.error("Phone number must be 10 digits");
      return false;
    }

    // Website validation (basic URL check)
    const websiteRegex = /^(https?:\/\/)?([\w-]+)+([\w-]*)\.[a-z]+(\/[\w-]*)*$/;
    if (website && !websiteRegex.test(website)) {
      toast.error("Invalid website URL");
      return false;
    }

    // HR Name validation
    if (hrName.trim().length < 2) {
      toast.error("HR Name is required");
      return false;
    }

    // Password validation (minimum 6 characters)
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return false;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return false;
    }

    return true;
  };

 /* const handleChange = (e) => {
    setCompany({ ...company, [e.target.name]: e.target.value });
  };*/
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCompany((prev) => ({ ...prev, [name]: value }));
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);
      //const res = await axios.post("/api/company/register", company);
      const res = await axios.post("http://localhost:8080/api/v1/company/register", company);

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
    <Layout title="Company Registration - Smart Campus">
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Company Registration</h2>
          <h6 style={{ textAlign: "center", marginBottom: "20px" }}>
  Please fill in your details to create an account
</h6>
          <form onSubmit={handleSubmit} style={styles.form}>
            

          <div style={styles.inputGroup}>
  <FaBuilding style={styles.icon} /> {/* Optional icon for company name */}
  <input
    type="text"
    name="companyName"
    value={company.companyName}
    onChange={handleChange}
    placeholder="Company Name"
    required
    style={styles.input}
  />
</div>

            <div style={styles.inputGroup}>
              <FaEnvelope style={styles.icon} />
             

              <input
                type="email"
                name="email"
                value={company.email}
                onChange={handleChange}
                placeholder="Email"
                required
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <FaPhone style={styles.icon} />
              <input
                type="tel"
                name="phone"
                value={company.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <FaGlobe style={styles.icon} />
              <input
                type="text"
                name="website"
                value={company.website}
                onChange={handleChange}
                placeholder="Company Website"
                required
                style={styles.input}
              />
            </div>
            <div style={styles.inputGroup}>
              <FaUserTie style={styles.icon} />
              <input
                type="text"
                name="hrName"
                value={company.hrName}
                onChange={handleChange}
                placeholder="HR Name"
                required
                style={styles.input}
              />
            </div>
          
            <div style={styles.inputGroup}>
              <FaLock style={styles.icon} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={company.password}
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
                value={company.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                required
                style={styles.input}
              />
            </div>
            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? "Registering..." : "Register Company"}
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
    maxWidth: "600px",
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

export default CompanyRegister;
