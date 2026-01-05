import express from "express";
import multer from "multer";
import User from "../models/userModel.js";

const router = express.Router();

// ✅ Multer Configuration for File Uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // Make sure "uploads/" directory exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// ✅ Update User Data in Database
router.post("/updateUser", upload.single("resume"), async (req, res) => {
  try {
    const { name, email, phone, registrationno, branch, academicYear } = req.body;

    // Handle resume file path if uploaded
    const resume = req.file ? `/uploads/${req.file.filename}` : req.body.resume;

    const updatedUser = await User.findOneAndUpdate(
      { email }, // Find by email
      {
        $set: {
          name,
          phone,
          registrationno,
          branch,
          academicYear,
          resume,
        },
      },
      { new: true } // Return updated user
    );

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({ success: true, user: updatedUser });
  } catch (error) {
    console.error("Update error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
