
import FilteredApplication from "../models/FilteredApplication.js";
import ApprovedJob from "../models/ApprovedJob.js"; // make sure this is the correct path
import userModel from "../models/userModel.js";
import companyModel from "../models/companyModel.js";
import jobModel from "../models/jobModel.js"; // Assuming this is your original job model


export const saveFilteredApplications = async (req, res) => {
  try {
    const { jobId, filteredApplications } = req.body;

    if (!jobId || !filteredApplications || !Array.isArray(filteredApplications)) {
      return res.status(400).json({ success: false, message: "Invalid input." });
    }

    // 🔍 Fetch approved job document
    const approvedJob = await ApprovedJob.findById(jobId);
    if (!approvedJob) {
      return res.status(404).json({ success: false, message: "Approved job not found." });
    }

    const savedApps = await Promise.all(
      filteredApplications.map(async (app) => {
        const newApp = new FilteredApplication({
          
          studentId: app.studentId,
          companyId: app.companyId,
          approvedJobId: jobId,                // This is the _id of ApprovedJob
          originalJobId: approvedJob.jobId,    // jobId inside ApprovedJob (likely original Job)
          studentName: app.studentName,
          studentEmail: app.studentEmail,
          studentBranch: app.studentBranch,
          studentAcademicYear: app.studentAcademicYear,
          marks10th: app.marks10th,
          marks12th: app.marks12th,
          cgpi: app.cgpi,
          resumeUrl: app.resumeUrl,
          sent: true // ✅ add this line
        });

        return await newApp.save();
      })
    );

    res.status(200).json({
      
      success: true,
      message: "Filtered applications saved successfully",
      data: savedApps,
     

    });
   

  } catch (error) {
    console.error("Error saving filtered applications:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};


// Get filtered applications based on job ID
// Get filtered applications based on job ID
export const getFilteredApplications = async (req, res) => {
  try {
    const jobId = req.params.jobId;

    if (!jobId) {
      return res.status(400).json({ success: false, message: "Job ID is required." });
    }

    // Fetch the approved job document by jobId
    const approvedJob = await ApprovedJob.findById(jobId);
    if (!approvedJob) {
      return res.status(404).json({ success: false, message: "Approved job not found." });
    }

    // Fetch filtered applications matching the originalJobId (from ApprovedJob)
    const applications = await FilteredApplication.find({ originalJobId: approvedJob.jobId })
      .sort({ createdAt: -1 });

    // If no applications found
    if (applications.length === 0) {
      return res.status(404).json({ success: false, message: "No applications found." });
    }

    // Prepare applications with the relevant details
    const applicationsWithDetails = await Promise.all(applications.map(async (app) => {
      // Fetch company details using companyId
      const company = await companyModel.findById(app.companyId);
      
      // Fetch job details using originalJobId
      const job = await jobModel.findById(app.originalJobId);

      return {
        _id: app._id,
        studentId: app.studentId,
        companyId: app.companyId,
        approvedJobId: app.approvedJobId,
        originalJobId: app.originalJobId,
        studentName: app.studentName,
        studentEmail: app.studentEmail,
        studentBranch: app.studentBranch,
        studentAcademicYear: app.studentAcademicYear,
        marks10th: app.marks10th,
        marks12th: app.marks12th,
        cgpi: app.cgpi,
        resumeUrl: app.resumeUrl,
        sent: app.sent,
        createdAt: app.createdAt,
        companyName: company ? company.companyName : null,
        jobTitle: job ? job.jobTitle : null,  // Fetch jobTitle from jobModel
        jobDescription: job ? job.jobDescription : null  // Optionally fetch jobDescription
      };
    }));

    res.status(200).json({ success: true, data: applicationsWithDetails });

  } catch (error) {
    console.error("Error fetching filtered applications:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};



  export const checkIfApplicationsSent = async (req, res) => {
    try {
      const { jobId } = req.params;
  
      // Find if any filtered applications exist with `approvedJobId` and `sent: true`
      const existing = await FilteredApplication.findOne({
        approvedJobId: jobId,
        sent: true,
      });
  
      if (existing) {
        return res.status(200).json({ sent: true });
      } else {
        return res.status(200).json({ sent: false });
      }
    } catch (err) {
      console.error("Error checking sent status:", err);
      res.status(500).json({ sent: false, error: "Server error" });
    }
  };
  

 
  // Get filtered applications based on company ID
export const getFilteredApplicationsByCompany = async (req, res) => {
  try {
    const { companyId } = req.params;

    if (!companyId) {
      return res.status(400).json({ success: false, message: "Company ID is required." });
    }

    // Fetch filtered applications where companyId matches
    const applications = await FilteredApplication.find({ companyId }).sort({ createdAt: -1 });

    if (!applications.length) {
      return res.status(404).json({ success: false, message: "No applications found for this company." });
    }

    const applicationsWithDetails = await Promise.all(applications.map(async (app) => {
      const student = await userModel.findById(app.studentId);
      const job = await jobModel.findById(app.originalJobId);
      const approvedJob = await ApprovedJob.findById(app.approvedJobId);

      return {
        ...app.toObject(),
        studentName: student ? student.name : null,
        studentEmail: student ? student.email : null,
        jobTitle: job ? job.jobTitle : (approvedJob ? approvedJob.jobTitle : null),
      };
    }));

    res.status(200).json({ success: true, data: applicationsWithDetails });
  } catch (error) {
    console.error("Error fetching applications by company ID:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
//filterappcontr