import Result from '../models/Result.js';
import Job from '../models/jobModel.js'; // Import Job model to get the job information

export const getResultsController = async (req, res) => {
  try {
    // Extract companyId and jobId from query params
    const { companyId, jobId } = req.query;

    // If both companyId and jobId are provided, filter by them
    if (companyId && jobId) {
      const results = await Result.find({ companyId, jobId });

      if (!results || results.length === 0) {
        return res.status(404).json({ success: false, message: 'No results found for this job and company' });
      }

      return res.status(200).json({ success: true, results });
    }

    // If no filters are provided, fetch all results
    const results = await Result.find();

    if (!results || results.length === 0) {
      return res.status(404).json({ success: false, message: 'No results found' });
    }

    res.status(200).json({ success: true, results });

  } catch (err) {
    console.error("Error fetching results:", err);
    res.status(500).json({ success: false, message: "Failed to fetch results", error: err.message });
  }
};


// Controller for creating results
export const createResultController = async (req, res) => {
  try {
    const { companyId, jobId, selectedStudents } = req.body;

    // Fetch job details to get company name, job title, and salary package
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    // Create a separate document for each student with the job details
    const results = await Promise.all(
      selectedStudents.map(async (student, index) => {
        const result = new Result({
          companyId,
          jobId,
          companyName: job.companyName,  // Add company name
          jobTitle: job.jobTitle,        // Add job title
          salaryPackage: job.salaryPackage, // Add salary package
          srNo: index + 1,
          ...student
        });
        return await result.save();
      })
    );

    res.status(201).send({ success: true, message: 'Results created', results });
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, message: 'Error creating results', err });
  }
};



// Fetch results by companyId
const getResultsByCompany = async (req, res) => {
  const { companyId } = req.query;  // Assuming companyId is passed via query params

  try {
    // Fetch results only for the given companyId
    const results = await Result.find({ companyId }).exec();

    if (!results || results.length === 0) {
      return res.status(404).json({ success: false, message: 'No results found for this company' });
    }

    res.json({ results });
  } catch (error) {
    console.error('Error fetching results:', error);
    res.status(500).json({ error: 'Error fetching results.' });
  }
};

// Add new endpoint to fetch results by companyId
export {
  getResultsByCompany,
};


// In your backend controller
export const getResults = async (req, res) => {
  try {
    const { companyId, jobId } = req.query;

    console.log("Received companyId:", companyId);
    console.log("Received jobId:", jobId);

    if (!companyId || !jobId) {
      return res.status(400).json({ success: false, message: "Missing companyId or jobId" });
    }

    const result = await Result.findOne({ companyId, jobId });

    if (!result) {
      return res.status(404).json({ success: false, message: "Result not found for given job." });
    }

    res.status(200).json({ success: true, result }); // Send only that job's result
  } catch (error) {
    console.error("Error fetching results:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

//rsltcontl