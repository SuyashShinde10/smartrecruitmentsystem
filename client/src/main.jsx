import React, { StrictMode } from "react"; // ✅ Import React
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { AuthProvider } from "./context/auth.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";


createRoot(document.getElementById("root")).render(
  <AuthProvider>
 <BrowserRouter>
  
  <App />
    
  </BrowserRouter>
  </AuthProvider>
);
