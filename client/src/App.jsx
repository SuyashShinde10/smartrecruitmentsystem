import React from "react";
import { JobProvider } from './context/JobContext'; // Correct path based on folder structure
import { CompanyProvider } from './context/CompanyContext'; // adjust path as needed
import { StudentProvider } from "./context/StudentContext";

import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";  // Ensure this path is correct
import About from "./pages/About"; // Ensure this file exists
import Contact from "./pages/Contact"; 
import Policy from "./pages/Policy";
import Pagenotfound from "./pages/Pagenotfound";
import Register from "./pages/Auth/Register"; 
import Login from "./pages/Auth/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/user/Dashboard";
import PrivateRoute from "./components/Routes/Private";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResumeMaker from "./pages/ResumeMaker";
import AdminRoute from "./components/Routes/AdminRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import Updates from "./pages/Updates";
import Test from "./pages/Test";
import Results from "./pages/Results";
import CompanyRegister from "./pages/Auth/CompanyRegister";
import CompanyHome from "./company/CompanyHome";
import VolunteerRegister from "./pages/Auth/VolunteerRegister";
import Notice from "./company/Notice";
import PostJob from "./company/PostJob";
import JobListings from "./pages/JobListings";
import SelectedStu from "./company/SelectedStu";
import TpoDash from "./tpo/TpoDash";

import AdminResults from "./tpo/AdminResults";
import AdminUpdates from "./tpo/AdminUpdates";

import Aptitest from "./pages/Aptitest";
import Techtest from "./pages/techtest";
import Codetest from "./pages/codetest";
//import CompanyDashboard from "./company/companyDashboard";
import CompanyProfile from "./company/CompanyProfile";
import CreateTask from "./tpo/CreateTask";
import VolunteerPage from "./tpo/VolunteerPage";
import RegisteredStudents from "./tpo/RegisteredStudents";
import VolunteerHome from "./pages/volunteer/VolunteerHome";
import VolunteerProfile from "./pages/volunteer/VolunteerProfile";
import RegisteredCompanies from "./tpo/RegisteredCompanies";
import PendingJobs from "./tpo/PendingJobs";
import ViewApplicationPage from "./company/ViewApplicationPage";
import ViewResult from "./tpo/ViewResult";
import CompanyResult from "./company/CompanyResult";
import Shortlisted from "./pages/Shortlisted";
import TaskList from "./pages/volunteer/TaskList";
import Resultscompany from "./tpo/Resultscompany";
import VolunteerNotice from "./pages/volunteer/VolunteerNotice";
import VolunteerRoute from "./components/Routes/VolunteerRoute"; //app.jsx
import CompanyRoute from "./components/Routes/CompanyRoute";


const App = () => {
  return (
    <StudentProvider>
    <CompanyProvider>
    <JobProvider> {/* Wrap the entire Router inside JobProvider */}
   
    
        


        <Routes>
      {/* Protected Routes for regular users */}
      <Route element={<PrivateRoute />}>
        <Route path="/dashboard/user" element={<Dashboard />} />
        <Route path="/JobListings" element={<JobListings />} />
      
        <Route path="/resume-maker" element={<ResumeMaker />} />
        <Route path="/test" element={<Test />} />
        <Route path="/Aptitest" element={<Aptitest />} />
        <Route path="/techtest" element={<Techtest />} />
        <Route path="/codetest" element={<Codetest />} />
        <Route path="/Updates" element={<Updates />} />
        <Route path="/Shortlisted" element={<Shortlisted />} />
        <Route path="/Results" element={<Results />} />
      </Route>

      <Route path="/" element={<Home />} />
<Route element={<CompanyRoute />}>
  <Route path="/companyHome" element={<CompanyHome />} />
  <Route path="/Notice" element={<Notice />} />
  <Route path="/PostJob" element={<PostJob />} />
  <Route path="/SelectedStu" element={<SelectedStu />} />
  <Route path="/CompanyProfile" element={<CompanyProfile />} />
  <Route path="/ViewApplicationPage" element={<ViewApplicationPage />} />
  <Route path="/CompanyResult" element={<CompanyResult />} />
</Route>
   
      {/* Admin Routes */}

      <Route element={<AdminRoute />}>
  <Route path="/TpoDash" element={<TpoDash />} />
  <Route path="/RegisteredCompanies" element={<RegisteredCompanies />} />
  <Route path="/RegisteredStudents" element={<RegisteredStudents />} />
  <Route path="/VolunteerPage" element={<VolunteerPage />} />
  <Route path="/AdminUpdates" element={<AdminUpdates />} />
  <Route path="/CreateTask" element={<CreateTask />} />
  <Route path="/PendingJobs" element={<PendingJobs />} />
  <Route path="/AdminResults" element={<AdminResults />} />
  <Route path="/ViewResult" element={<ViewResult />} />
  <Route path="/Resultscompany" element={<Resultscompany />} />
  </Route>



 
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/policy" element={<Policy />} />
      
      <Route path="/*" element={<Pagenotfound />} />
      
    
      <Route path="/CompanyRegister" element={<CompanyRegister />} />
     
      <Route path="/VolunteerRegister" element={<VolunteerRegister />} />
     
      

      
     
      
     


      
       

       
        
       
       
     
 
      
        
       
       


          {/* Volunteer Protected Routes */}
  <Route element={<VolunteerRoute />}>
    <Route path="/VolunteerHome" element={<VolunteerHome />} />
    <Route path="/VolunteerProfile" element={<VolunteerProfile />} />
    <Route path="/VolunteerNotice" element={<VolunteerNotice />} />
    <Route path="/TaskList" element={<TaskList />} />
  </Route>

    </Routes>

    </JobProvider>
    </CompanyProvider>
    </StudentProvider>
     
  );
};

export default App;
