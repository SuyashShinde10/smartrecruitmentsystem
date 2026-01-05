import Job from '../models/jobModel.js';

// controllers/approvedJobController.js (or wherever you keep it)

import ApprovedJob from '../models/ApprovedJob.js';


export const approveJob = async (req, res) => {
  try {
    const jobId = req.params.id;

    // Check if already approved
    const alreadyApproved = await ApprovedJob.findOne({ jobId });
    if (alreadyApproved) {
      return res.status(400).json({ message: 'Job already approved' });
    }

    // Find the original job
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Save to ApprovedJob collection
    const approvedJob = new ApprovedJob({
      jobId,
      jobTitle: job.jobTitle,
      companyName: job.companyName,
      companyId: job.companyId, // ✅ add this line
      location: job.location,
      package: job.package,
      deadline: job.deadline,
      description: job.description,
      requirements: job.requirements,
      eligibleBranches: job.eligibleBranches,
    });

    await approvedJob.save();

    // ✅ Update the original job’s approved status
    job.approved = true;
    await job.save();

    res.status(200).json({ message: 'Job approved successfully' });
  } catch (error) {
    console.error('Error approving job:', error);
    res.status(500).json({ message: 'Server error while approving job' });
  }
};



export const getAllApprovedJobs = async (req, res) => {
    try {
      const jobs = await ApprovedJob.find().sort({ createdAt: -1 }); // Latest first
      res.status(200).json({ success: true, jobs });
    } catch (error) {
      console.error("Error fetching approved jobs:", error);
      res.status(500).json({ success: false, message: "Server error" });
    }
  };
//approvedJobController