import { useState, useEffect } from "react";
import { useAuth } from "../../context/auth";
import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import Spinner from "../Spinner";

export default function CompanyRoute() {
  const [ok, setOk] = useState(false);
  const [auth] = useAuth();
  const navigate = useNavigate();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const authCheck = async () => {
      try {
        const res = await axios.get("/api/v1/auth/company-auth", {
          headers: {
            Authorization: `Bearer ${auth?.token}`,
          },
        });

        if (!isMounted) return;

        if (res.data.ok) {
          setOk(true);
        } else {
          navigate("/login");
        }
      } catch (err) {
        if (!isMounted) return;
        console.error("Company auth check failed:", err);
        navigate("/login");
      } finally {
        if (!isMounted) return;
        setCheckingAuth(false);
      }
    };

    if (auth?.token) {
      authCheck();
    } else if (auth.token === "") {
      // token not loaded yet, keep loading
      setCheckingAuth(true);
    } else {
      // no token at all, redirect immediately
      navigate("/login");
      setCheckingAuth(false);
    }

    return () => {
      isMounted = false;
    };
  }, [auth?.token, navigate]);

  if (checkingAuth) return <Spinner />;

  return ok ? <Outlet /> : null; // Redirect handled inside useEffect
}
