import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout/Layout"; // Ensure correct path to Layout component

const SignUp = () => {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  /*const handleContinue = () => {
    if (role) {
      if (role === "volunteer") {
        navigate(`/register/volunteer`);
      } else if (role === "company") {
        navigate(`/CompanyRegister`);
      } else {
        navigate(`/register?role=${role}`);
      }
    }
  };*/
  const handleContinue = () => {
    if (role) {
        if (role === "volunteer") {
            navigate(`/volunteerRegister`); // Updated route for volunteer
        } else if (role === "company") {
            navigate(`/CompanyRegister`);
        } else {
            navigate(`/register?role=${role}`);
        }
    }
};

  
  
  

  return (
    <Layout title="Sign Up - Smart Campus">
      <div
        style={{
          minHeight: "80vh", // Adjusted to fit between header & footer
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(to bottom right, #f8f9fa, #e9ecef)",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "400px",
            background: "#fff",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
            textAlign: "center",
          }}
        >
          <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "8px" }}>
            Sign Up
          </h1>
          <p style={{ fontSize: "14px", color: "#6c757d", marginBottom: "20px" }}>
            Please select your role to continue
          </p>

          {/* Role Selection Dropdown */}
          <div style={{ marginBottom: "20px", textAlign: "left" }}>
            <label style={{ fontWeight: "bold", fontSize: "14px", display: "block", marginBottom: "5px" }}>
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                fontSize: "16px",
                backgroundColor: "white",
              }}
            >
              <option value="" disabled>
                Select your role
              </option>
              <option value="student">Student</option>
              <option value="volunteer">Volunteer</option>
              <option value="company">Company</option>
            </select>
          </div>

          {/* Continue Button */}
          <button
            onClick={handleContinue}
            disabled={!role}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: role ? "#007bff" : "#adb5bd",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: role ? "pointer" : "not-allowed",
              transition: "background 0.3s",
            }}
          >
            Continue
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default SignUp;
