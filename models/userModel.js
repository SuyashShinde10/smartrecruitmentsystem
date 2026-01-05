import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    registrationno: { type: String, required: true },
    branch: { type: String, required: true },
    academicYear: { type: String, default: "" },  // ✅ Academic Year
    resume: { type: String, default: "" },  // ✅ Resume URL
    answer: { type: String, required: true },
    role: { 
      type: String, 
      enum: ["student", "volunteer", "company", "admin"], 
      required: true 
    }, // ✅ Modified role field
  },
  { timestamps: true }
);

export default mongoose.model("users", userSchema);
