import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    companyID: { 
      type: String, 
      unique: true, 
      required: true, 
      default: () => new mongoose.Types.ObjectId().toString() 
    },

    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    website: { type: String, required: true },
    hrName: { type: String, required: true },
    phone: { type: String, required: true },
    companyName: { type: String, required: true },
    role: { type: Number, default: 2 },  // 2 = Company

    status: {
      type: String,
      enum: ["Pending", "Approved", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Company", companySchema);
