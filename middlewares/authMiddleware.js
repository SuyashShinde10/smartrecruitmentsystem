import JWT from "jsonwebtoken";
import userModel from "../models/userModel.js";
import companyModel from "../models/companyModel.js";
import volunteerModel from "../models/volunteerModel.js";
import dotenv from "dotenv";

dotenv.config();

// 🗺️ Role Mapping
const roleMap = {
  1: "student",
  2: "company",
  3: "volunteer",
  4: "admin",
};

// 🔒 Middleware: Validate Token & Attach User Info
export const requireSignIn = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ success: false, message: "Authorization token missing" });
    }

    const decoded = JWT.verify(token, process.env.JWT_SECRET);

    // Try to find user from any of the models
    let user =
      (await userModel.findById(decoded._id)) ||
      (await companyModel.findById(decoded._id)) ||
      (await volunteerModel.findById(decoded._id));

    if (!user) {
      return res.status(401).json({ success: false, message: "Unauthorized access" });
    }

    const roleNumber = parseInt(user.role); // Ensures role is treated as a number
    const roleValue = roleMap[roleNumber] || "unknown";

    req.user = {
      _id: user._id,
      email: user.email,
      role: roleValue,
      name: user.name || user.hrName || "",
      companyName: user.companyName || user.hrName || "",
    };

    // Debugging output (optional)
    console.log("✅ User Authenticated:", req.user);

    next();
  } catch (error) {
    console.error("❌ Auth Error:", error);
    res.status(401).json({ success: false, message: "Invalid token" });
  }
};

// 🛑 Admin Middleware (Role must be "admin")
export const isAdmin = async (req, res, next) => {
  try {
    console.log("🔐 isAdmin Role Check:", req.user.role); // Debug line
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Forbidden: Admins only" });
    }
    next();
  } catch (error) {
    console.error("❌ Admin Middleware Error:", error);
    res.status(500).json({ success: false, message: "Error in admin middleware" });
  }
};

// 🏆 Volunteer Middleware (Role must be 3)
export const isVolunteer = async (req, res, next) => {
  try {
    const volunteer = await volunteerModel.findById(req.user._id);
    if (!volunteer || parseInt(volunteer.role) !== 3) {
      return res.status(403).json({ success: false, message: "Forbidden: Volunteers only" });
    }
    next();
  } catch (error) {
    console.error("❌ Volunteer Middleware Error:", error);
    res.status(500).json({ success: false, message: "Error in volunteer middleware" });
  }
};

// 🏢 Company Middleware (Role must be 2)
export const isCompany = async (req, res, next) => {
  try {
    const company = await companyModel.findById(req.user._id);
    if (!company || parseInt(company.role) !== 2) {
      return res.status(403).json({ success: false, message: "Forbidden: Companies only" });
    }
    next();
  } catch (error) {
    console.error("❌ Company Middleware Error:", error);
    res.status(500).json({ success: false, message: "Error in company middleware" });
  }
};
