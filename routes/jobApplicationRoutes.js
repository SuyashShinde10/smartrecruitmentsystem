import express from 'express';
import { applyForJob} from '../controllers/jobApplicationController.js'; // Update path as needed
import { uploadResume } from '../middlewares/multerConfig.js';

//tody
//import JobApplication from "../models/JobApplication.js"; // Your JobApplication model
//port ApprovedJob from "../models/ApprovedJob.js"; // Your ApprovedJob model (assuming it exists)
import JobApplication from '../models/JobApplication.js';
import ApprovedJob from '../models/ApprovedJob.js';



const router = express.Router();

// Route for job application submission
router.post('/apply', uploadResume.single('resume'), applyForJob);





// Endpoint to get job applications by jobId and companyId
router.get('/jobApplications/:jobId', async (req, res) => {
    const { jobId } = req.params;
  
    try {
      const applications = await JobApplication.find({ approvedJobId: jobId })
        .populate('approvedJobId');
  
      if (!applications.length) {
        return res.status(404).json({ success: false, message: 'No applications found' });
      }
  
      res.status(200).json({ success: true, applications });
    } catch (error) {
      console.error('Error fetching applications:', error);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  });
  

// Check if the current student has applied for a job
router.get('/hasApplied/:jobId/:studentId', async (req, res) => {
  const { jobId, studentId } = req.params;

  try {
    const existingApplication = await JobApplication.findOne({
      approvedJobId: jobId,
      studentId,
    });

    res.status(200).json({ applied: !!existingApplication });
  } catch (error) {
    console.error('Error checking application status:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});


export default router;
