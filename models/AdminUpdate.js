import mongoose from "mongoose";

const AdminUpdateSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  postTo: { type: String, enum: ["both", "student", "volunteer"], required: true },
  createdAt: { type: Date, default: Date.now },
  expiry: { type: Date, required: true },
});

const AdminUpdate = mongoose.model("AdminUpdate", AdminUpdateSchema);

export default AdminUpdate;
