import Job from "../models/jobModel.js";


export const postJobController = async (req, res) => {
  try {
    const job = new Job(req.body);
    await job.save();
    res.status(201).json({ success: true, message: "Job posted successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to post job",
      error: error.message,
    });
  }
};

export const getAllJobsController = async (req, res) => {
  try {
    const jobs = await Job.find(); // ✅ Corrected this line
    res.status(200).send({ success: true, jobs });
  } catch (error) {
    console.log(error);
    res.status(500).send({ success: false, message: "Error getting jobs" });
  }
};
//jobcontroller

// Controller to get jobs by company//aded 
export const getJobsByCompany = async (req, res) => {
  try {
    const { companyId } = req.params;
    console.log("Company ID received:", companyId);  // Check the received ID

    const jobs = await Job.find({ companyId });

    res.status(200).json({ success: true, jobs });
  } catch (error) {
    console.error("Error fetching jobs by company:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};


