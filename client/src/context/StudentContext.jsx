import React, { createContext, useContext, useState, useEffect } from "react";

const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [studentInfo, setStudentInfo] = useState(null);

  useEffect(() => {
    const storedStudent = localStorage.getItem("studentInfo");
    if (storedStudent) {
      setStudentInfo(JSON.parse(storedStudent));
    }
  }, []);

  return (
    <StudentContext.Provider value={{ studentInfo, setStudentInfo }}>
      {children}
    </StudentContext.Provider>
  );
};

export const useStudentContext = () => useContext(StudentContext);
