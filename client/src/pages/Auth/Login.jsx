import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Layout from "../../components/Layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { FaEnvelope, FaLock, FaEyeSlash, FaEye } from "react-icons/fa";
import { useAuth } from "../../context/auth";
import { useCompany } from "../../context/CompanyContext";
import { useStudentContext } from "../../context/StudentContext";
import Swal from 'sweetalert2';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [auth, setAuth] = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { setCompany } = useCompany(); // Use company context
  const { setStudentInfo } = useStudentContext(); // Use student context

  useEffect(() => {
    if (auth?.user) {
      const userRole = String(auth.user.role);
      
      if (userRole === "1") navigate("/TpoDash", { replace: true });
      else if (userRole === "2") navigate("/companyHome", { replace: true });
      else if (userRole === "3") navigate("/Volunteerhome", { replace: true });
      else if (userRole === "4") navigate("/TpoDash", { replace: true });
      else navigate("/", { replace: true });
    }
  }, [auth?.user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      console.log("🔹 Sending Login Request:", { email, password });
  
      const res = await axios.post("/api/v1/auth/login", { email, password });
      console.log("🔹 Server Response:", res.data);
  
      if (res.data.success) {
        const { user, token } = res.data;
  
        setAuth({ user, token });
        localStorage.setItem("auth", JSON.stringify(res.data));
  
        // ✅ SweetAlert
        Swal.fire({
          icon: 'success',
          title: 'Login Successful!',
          text: `Welcome, ${user.name || user.companyName || 'User'}!`,
          timer: 2000,
          showConfirmButton: false,
        });
  
        // 🎓 Student Login
        if (String(user.role) === "0") {
          const studentData = {
            _id: user._id,
            name: user.name,
            email: user.email,
            branch: user.branch,
            academicYear: user.academicYear,
          };
          setStudentInfo(studentData);
          localStorage.setItem("studentInfo", JSON.stringify(studentData));
          localStorage.setItem("studentId", studentData._id);
          console.log("✅ Saved studentId:", studentData._id);
        }
  
        // 🏢 Company Login
        if (user.role === 2) {
          setCompany({
            _id: user._id,
            companyName: user.companyName,
            email: user.email,
          });
          localStorage.setItem("companyInfo", JSON.stringify(user));
  
          const companyInfo = JSON.parse(localStorage.getItem("companyInfo"));
          if (companyInfo?._id) {
            console.log("Company ID:", companyInfo._id);
          } else {
            console.error("Company ID is missing!");
          }
        }
  
      } else {
        toast.error(res.data.message);
      }
  
    } catch (error) {
      if (error.response) {
        if (error.response.status === 403) {
          Swal.fire({
            icon: 'warning',
            title: 'Access Denied',
            text: error.response.data.message,
            confirmButtonColor: '#d33',
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: 'Login failed. Please try again.',
            confirmButtonColor: '#3085d6',
          });
        }
        console.error("🚨 Login Request Failed:", error.response?.data || error.message);
      } else {
        toast.error("Network error. Please check your connection.");
      }
    } finally {
      setLoading(false); // ✅ Always stop loading
    }
  };
  
  return (
    <Layout title={"Login - Smart Campus"}>
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Please enter your details to access your account</p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <FaEnvelope style={styles.icon} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                style={styles.input}
              />
            </div>

            <div style={styles.inputGroup}>
              <FaLock style={styles.icon} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                style={styles.input}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.showPasswordBtn}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

            <button type="submit" disabled={loading} style={styles.button}>
              {loading ? "Logging in..." : "Sign in"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => navigate("/forgot-password")}
            style={styles.forgotPasswordBtn}
          >
            Forgot Password?
          </button>

          <p style={styles.footer}>
            Don't have an account? <a href="/signup" style={styles.link}>Sign up</a>
          </p>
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
    minHeight: "100vh",
    backgroundColor: "#f8f9fa",
    padding: "20px",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  title: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  subtitle: {
    fontSize: "14px",
    color: "#6c757d",
    marginBottom: "20px",
  },
  inputGroup: {
    position: "relative",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "12px 40px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    fontSize: "16px",
  },
  icon: {
    position: "absolute",
    left: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#777",
  },
  showPasswordBtn: {
    position: "absolute",
    right: "10px",
    top: "50%",
    transform: "translateY(-50%)",
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#777",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
  },
  forgotPasswordBtn: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#6c757d",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  },
  footer: {
    marginTop: "15px",
    fontSize: "14px",
  },
  link: {
    color: "#007bff",
    textDecoration: "none",
  },
};

export default Login;
