import userModel from "../models/userModel.js";
import companyModel from "../models/companyModel.js";
import volunteerModel from "../models/volunteerModel.js";

// =======================================
// @desc    Get All Registered Users
// @route   GET /api/users
// @access  Public or Admin (You can restrict as needed)
// =======================================
export const getAllUsersController = async (req, res) => {
  try {
    const users = await userModel.find().select("-password"); // exclude password
    res.status(200).json({
      success: true,
      message: "All users fetched successfully",
      users,
    });
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// =======================================
// @desc    Get Profile for Logged-in User (Any Role)
// @route   GET /api/users/profile
// @access  Private (JWT Required)
// =======================================
export const getProfileController = async (req, res) => {
  try {
    const user =
      (await userModel.findById(req.user._id).select("-password")) ||
      (await companyModel.findById(req.user._id).select("-password")) ||
      (await volunteerModel.findById(req.user._id).select("-password"));

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      ...user._doc,
      companyName: user.companyName || user.hrName || "", // for UI display
    });
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
