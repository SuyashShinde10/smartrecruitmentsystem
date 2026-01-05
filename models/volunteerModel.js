import mongoose from "mongoose";

const volunteerSchema = new mongoose.Schema(
  {
    volunteerID: { 
      type: String, 
      unique: true, 
      required: true, 
      default: () => new mongoose.Types.ObjectId().toString() 
    }, // Unique Volunteer ID

    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    password: { type: String, required: true },
    role: { type: Number, default: 3},  // Role 1 for volunteers

    status: {
      type: String,
      enum: ["Pending", "Approved", "Cancelled"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Volunteer", volunteerSchema);
