import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  jobTitle: { type: String, required: true },
  companyName: { type: String, required: true },
  companyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Company", // assuming your company model is called 'Company'
    required: true,
  },
 
  location: { type: String, required: true },
  package: { type: String, required: true },
  deadline: { type: Date, required: true },
  description: { type: String, required: true },
  requirements: { type: String, required: true },
  eligibleBranches: [{ type: String }],
  postedOn: { type: Date, default: Date.now },

  // ✅ Add this line below
  approved: { type: Boolean, default: false},
 

}, {
  timestamps: true
});

const Job = mongoose.model("Job", jobSchema);

export default Job;
