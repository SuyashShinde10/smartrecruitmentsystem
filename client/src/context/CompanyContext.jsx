import { createContext, useContext, useState, useEffect } from "react";

// Create a Context for Company
const CompanyContext = createContext();

// Provider component to manage and provide company data
export const CompanyProvider = ({ children }) => {
  const [company, setCompany] = useState(null);
 

  useEffect(() => {
    // Optional: Check if there's company info in localStorage or session
    const storedCompany = localStorage.getItem("company");  // Adjust key based on your logic
    if (storedCompany) {
      setCompany(JSON.parse(storedCompany));  // Assuming company data is stored as a JSON string
    }
  }, []);

 

  return (
    <CompanyContext.Provider value={{ company, setCompany }}>
      {children}
    </CompanyContext.Provider>
  );
};

// Custom hook to access company data
export const useCompany = () => useContext(CompanyContext);
