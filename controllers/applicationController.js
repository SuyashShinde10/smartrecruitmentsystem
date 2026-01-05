import Application from "../models/Application.js";
import ApprovedJob from "../models/ApprovedJob.js";

export const getApplicationsByCompany = async (req, res) => {
  try {
    const companyId = req.user.id; // Get company ID from token (logged-in user)

    // Step 1: Find all approved jobs for this company
    const approvedJobs = await ApprovedJob.find({ companyId });

    // Step 2: Extract jobIds from approved jobs
    const jobIds = approvedJobs.map(job => job.jobId);

    // Step 3: Find applications for these jobIds
    const applications = await Application.find({ jobId: { $in: jobIds } });

    res.status(200).json({ success: true, applications });
  } catch (error) {
    console.error("Error fetching applications by company:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
