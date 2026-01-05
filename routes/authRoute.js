import express from "express";
import {
  registerController,
  loginController,
  forgotPasswordController,
  updateProfileController,
  updateCompanyProfileController,
  getCompanyProfileController,
} from "../controllers/authController.js";

import { requireSignIn, isAdmin, isVolunteer, isCompany } from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/uploadMiddleware.js";

const router = express.Router();

// 📄 Register with Resume Upload (multipart/form-data)
router.post("/register", upload.single("resume"), registerController);

// 🔐 Login Route
router.post("/login", loginController);

// 🔑 Forgot Password
router.post("/forgot-password", forgotPasswordController);

// 🔄 Update User Profile (with Resume Upload)
router.put("/profile", requireSignIn, upload.single("resume"), updateProfileController);

// 🏢 Update Company Profile
router.put("/company/profile", requireSignIn, updateCompanyProfileController);

// 📄 Get Company Profile
router.get("/company/profile", requireSignIn, getCompanyProfileController);

// 🧪 Test Route (Admin Only)
router.get("/test", requireSignIn, isAdmin, (req, res) => {
  res.status(200).send({ ok: true });
});

// ✅ Protected Route (User)
router.get("/user-auth", requireSignIn, (req, res) => {
  res.status(200).send({ ok: true });
});

// ✅ Protected Route (Admin Only)
router.get("/admin-auth", requireSignIn, isAdmin, (req, res) => {
  res.status(200).send({ ok: true });
});

// ✅ Protected Route (Volunteer Only)
router.get("/volunteer-auth", requireSignIn, isVolunteer, (req, res) => {
  res.status(200).send({ ok: true });
});

// ✅ Protected Route (Company Only)
router.get("/company-auth", requireSignIn, isCompany, (req, res) => {
  res.status(200).send({ ok: true });
});




export default router;
