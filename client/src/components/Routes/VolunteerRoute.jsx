// components/Routes/VolunteerRoute.jsx
import { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import Spinner from "../Spinner";

export default function VolunteerRoute() {
  const [ok, setOk] = useState(false);
  const [auth] = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const authCheck = async () => {
      try {
        const res = await axios.get("/api/v1/auth/volunteer-auth", {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        });

        if (res.data.ok) {
          setOk(true);
        } else {
          navigate("/login");
        }
      } catch (err) {
        console.error("Volunteer auth check failed:", err);
        navigate("/login");
      }
    };

    if (auth?.token) {
      authCheck();
    } else {
      navigate("/login");
    }
  }, [auth?.token]);

  return ok ? <Outlet /> : <Spinner />;
}
