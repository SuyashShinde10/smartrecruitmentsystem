import mongoose from 'mongoose';

const jobApplicationSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',  // Assuming you have a Student model
    required: true,
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',  // Assuming you have a Company model
    required: true,
  },
  
  /*jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',  // Assuming you have a Job model
    required: true,
  },*/

  approvedJobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ApprovedJob', // or whatever your approved job model is
    required: true,
  },
  originalJobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job', // Reference to original Job
    required: true,
  },
  
  studentName: {
    type: String,
    required: true,
  },
  studentEmail: {
    type: String,
    required: true,
  },
  studentBranch: {
    type: String,
    required: true,
  },
  studentAcademicYear: {
    type: String,
    required: true,
  },
  marks10th: {
    type: Number,
    required: true,
  },
  marks12th: {
    type: Number,
    required: true,
  },
  cgpi: {
    type: Number,
    required: true,
  },
 
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 60 * 60 * 24 * 30, // 30 days in seconds
  },
  
  resumeUrl: {
    type: String,
    required: false,
  },
}, { timestamps: true });  // Adding timestamps for createdAt/updatedAt fields

const JobApplication = mongoose.model('JobApplication', jobApplicationSchema);

export default JobApplication;
