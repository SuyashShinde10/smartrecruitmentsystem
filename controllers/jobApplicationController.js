import JobApplication from '../models/JobApplication.js';
import ApprovedJob from '../models/ApprovedJob.js';

export const applyForJob = async (req, res) => {
  try {
    console.log('File received:', req.file);
    console.log('Uploaded file path:', req.file?.path);

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Resume is required' });
    }

    const {
      studentId,
      companyId,
      jobId, // this is the approvedJobId from frontend
      name,
      email,
      branch,
      academicYear,
      marks10th,
      marks12th,
      cgpi,
    } = req.body;

    if (!studentId || !companyId || !jobId || !name || !email || !branch || !academicYear || !marks10th || !marks12th || !cgpi) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    // ✅ Fetch the ApprovedJob document to get the original jobId
    const approvedJob = await ApprovedJob.findById(jobId);
    if (!approvedJob) {
      return res.status(404).json({ success: false, message: 'Approved job not found' });
    }


    //added on 4june
const deadlinePassed = new Date(approvedJob.deadline) < new Date();
if (deadlinePassed) {
  return res.status(400).json({
    success: false,
    message: "The application deadline has passed."
  });
}

    // ✅ Create new job application with both job IDs
    const application = new JobApplication({
      studentId,
      companyId,
      approvedJobId: jobId,            // Approved Job's _id
      originalJobId: approvedJob.jobId, // Original Job's _id
      studentName: name,
      studentEmail: email,
      studentBranch: branch,
      studentAcademicYear: academicYear,
      marks10th,
      marks12th,
      cgpi,
      resumeUrl: req.file.path,
    });

    await application.save();

    res.status(201).json({
      success: true,
      message: 'Job application submitted successfully',
      application,
    });

  } catch (error) {
    console.error('Error applying for job:', error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};



//added today april

// Controller to get selected students for a specific job
// Get Selected Students for a Job
export const getSelectedStudentsByJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const selectedStudents = await JobApplication.find({
      approvedJobId: jobId,
      status: "Selected", // status must be 'Selected'
    }).select('studentName studentEmail studentBranch studentAcademicYear marks10th marks12th cgpi resumeUrl');

    res.status(200).json({ success: true, selectedStudents });
  } catch (error) {
    console.error('Error fetching selected students:', error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

//jobappcon