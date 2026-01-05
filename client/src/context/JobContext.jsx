import React, { createContext, useContext, useState } from 'react';

// Create the context
const JobContext = createContext();

// Provider component
export const JobProvider = ({ children }) => {
  const [approvedJobs, setApprovedJobs] = useState([]);

  return (
    <JobContext.Provider value={{ approvedJobs, setApprovedJobs }}>
      {children}
    </JobContext.Provider>
  );
};

// Custom hook to use the context
export const useJobContext = () => {
  return useContext(JobContext);
};
