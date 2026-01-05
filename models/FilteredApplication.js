import mongoose from "mongoose";


const filteredApplicationSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
    required: true,
  },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Company",
  },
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
  studentName: String,
  studentEmail: String,
  studentBranch: String,
  studentAcademicYear: String,
  marks10th: String,
  marks12th: String,
  cgpi: String,
  resumeUrl: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  sent: {
    type: Boolean,
    default: true, // set true on save
  },
});

const FilteredApplication = mongoose.model("FilteredApplication", filteredApplicationSchema);
export default FilteredApplication;
