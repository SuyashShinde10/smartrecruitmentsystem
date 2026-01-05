import { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import Spinner from "../Spinner";

export default function AdminRoute() {
  const [ok, setOk] = useState(null);
  const [auth] = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const authCheck = async () => {
      try {
        const res = await axios.get("/api/v1/auth/admin-auth", {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        });
        if (res.data.ok) {
          setOk(true); // ✅ authorized
        } else {
          setOk(false); // 🔒 not authorized
          redirectUser();
        }
      } catch (error) {
        console.error("❌ Admin route auth error:", error.response?.data || error.message);
        setOk(false);
        redirectUser();
      }
    };

    const redirectUser = () => {
      // Redirect based on role
      if (auth?.user?.role === "student") navigate("/");
      else if (auth?.user?.role === "company") navigate("/companyHome");
      else if (auth?.user?.role === "volunteer") navigate("/volunteerHome");
      else navigate("/login"); // default to homepage
    };

    if (auth?.token) authCheck();
  }, [auth?.token, auth?.user?.role, navigate]);

  if (ok === null) return <Spinner path="" />;
  return <Outlet />;
}
