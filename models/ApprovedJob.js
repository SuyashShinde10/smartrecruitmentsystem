import mongoose from 'mongoose';

const ApprovedJobSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
    unique: true
  },
  
  
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',  // or 'User' if companies are stored in the User model
    required: true
  },
  jobTitle: { type: String, required: true },
  companyName: { type: String, required: true },
  location: { type: String, required: true },
  package: { type: String, required: true },
  deadline: { type: Date, required: true },
  description: { type: String, required: true },
  requirements: { type: String, required: true },
  eligibleBranches: [{ type: String }],
  approvedAt: {
    type: Date,
    default: Date.now
  },

  // ✅ Add this field to keep a status flag inside the approved collection too
  approved: {
    type: Boolean,
    default: true
  },

 
  
}, {
  timestamps: true
});

const ApprovedJob = mongoose.model('ApprovedJob', ApprovedJobSchema);
export default ApprovedJob;
