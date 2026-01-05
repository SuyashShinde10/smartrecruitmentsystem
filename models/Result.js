import mongoose from "mongoose";

const selectedStudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  branch: { type: String, required: true },
  prNo: { type: String, required: true }
});

const resultSchema = new mongoose.Schema({
  companyId: { type: String, required: true },
  companyName: { type: String, required: true },
  jobTitle: { type: String, required: true },
  salaryPackage: { type: String, required: true },
  jobId: { type: String, required: true },
 
  selectedStudents: { type: [selectedStudentSchema], required: true }
}, {
  timestamps: true
});

const Result = mongoose.model("Result", resultSchema);

export default Result;
