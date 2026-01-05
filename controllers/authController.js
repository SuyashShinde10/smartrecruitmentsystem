import { compare } from "bcrypt";
import userModel from "../models/userModel.js";
import {comparePassword, hashPassword } from "./../helpers/authHelper.js";
import JWT from "jsonwebtoken";
import dotenv from 'dotenv';
import companyModel from "../models/companyModel.js"; // ✅ Add this import
import volunteerModel from "../models/volunteerModel.js";




/*export const registerController = async (req, res) => {
    try {
        const { name, email, password, phone, registrationno, branch, answer } = req.body;

        // Validations
        if (!name) return res.status(400).send({ message: "Name is required" });
        if (!email) return res.status(400).send({ message: "Email is required" });
        if (!password) return res.status(400).send({ message: "Password is required" });
        if (!phone) return res.status(400).send({ message: "Phone number is required" });
        if (!registrationno) return res.status(400).send({ message: "Registration No is required" });
        if (!branch) return res.status(400).send({ message: "Branch is required" });  // ✅ Added branch validation
        if (!answer) return res.status(400).send({ message: "Answer is required" });

        // Check if user exists
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).send({
                success: false,
                message: "User already registered. Please log in.",
            });
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Save new user
        const user = new userModel({
            name,
            email,
            phone,
            registrationno,
            branch,  // ✅ Save branch
            password: hashedPassword,
            answer,
        });

        await user.save();

        res.status(201).send({
            success: true,
            message: "User registered successfully",
            user,
        });
    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).send({
            success: false,
            message: "Error in Registration",
            error: error.message,
        });
    }
};*/


export const registerController = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      registrationno,
      branch,
      answer,
      password,
      academicYear,
    } = req.body;

    // ✅ Required field validation
    if (!name || !email || !password) {
      return res.status(400).send({
        success: false,
        message: "Name, email, and password are required!",
      });
    }

    if (!req.file) {
      return res.status(400).send({
        success: false,
        message: "Resume file is required!",
      });
    }

    // ✅ Check if user already exists
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).send({
        success: false,
        message: "User already exists with this email.",
      });
    }

    // ✅ Hash password before saving
    const hashedPassword = await hashPassword(password);
    const resumeUrl = `/uploads/${req.file.filename}`;

    const user = new userModel({
      name,
      email,
      phone,
      registrationno,
      branch,
      answer,
      password: hashedPassword, // 🟢 use hashed password here
      academicYear,
      resume: resumeUrl,
      role: "student", // default role
    });

    await user.save();

    res.status(201).send({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).send({
      success: false,
      message: "Something went wrong in registration",
      error: error.message,
    });
  }
};

/*export const updateProfileController = async (req, res) => {
    try {
      const { name, email, phone, registrationno, branch, academicYear } = req.body;
      const userId = req.user._id;
  
      let resumePath = req.user.resume; // Keep old resume if not updated
      if (req.file) {
        resumePath = `/uploads/${req.file.filename}`;
      }
  
      const updatedUser = await User.findByIdAndUpdate(
        userId,
        {
          name,
          email,
          phone,
          registrationno,
          branch,
          academicYear,
          resume: resumePath,
        },
        { new: true }
      );
  
      res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: updatedUser,
      });
    } catch (error) {
      console.error("Update error:", error);
      res.status(500).json({ success: false, message: "Profile update failed", error });
    }
  };*/



  export const updateProfileController = async (req, res) => {
    try {
      const { name, email, phone, registrationno, branch, academicYear } = req.body;
      const userId = req.user._id;
  
      let resumePath = req.user.resume; // Keep old resume if not updated
      if (req.file) {
        resumePath = `/uploads/${req.file.filename}`;
      }
  
      const updatedUser = await userModel.findByIdAndUpdate(
        userId,
        {
          name,
          email,
          phone,
          registrationno,
          branch,
          academicYear,
          resume: resumePath,
        },
        { new: true }
      );
  
      res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user: updatedUser,
      });
    } catch (error) {
      console.error("Update error:", error);
      res.status(500).json({ success: false, message: "Profile update failed", error });
    }
  };

  /*export const updateCompanyProfileController = async (req, res) => {
    try {
      const { name, email, phone, companyName, hrName, website } = req.body;
      const userId = req.user._id;
  
      const updatedUser = await userModel.findByIdAndUpdate(
        userId,
        {
          name,
          email,
          phone,
          companyName,
          hrName,
          website,
        },
        { new: true }
      );
  
      res.status(200).json({
        success: true,
        message: "Company profile updated successfully",
        user: updatedUser,
      });
    } catch (error) {
      console.error("Company update error:", error);
      res.status(500).json({ success: false, message: "Company profile update failed", error });
    }
  };*/

  // 📦 Get Company Profile Controller
export const getCompanyProfileController = async (req, res) => {
  try {
    const company = await companyModel.findById(req.user._id).select("-password");
    if (!company) {
      return res.status(404).send({ success: false, message: "Company not found" });
    }

    res.status(200).send({
      success: true,
      company,
    });
  } catch (error) {
    console.error("Get company profile error:", error);
    res.status(500).send({ success: false, message: "Error fetching company profile" });
  }
};


export const updateCompanyProfileController = async (req, res) => {
  try {
    const userRole = String(req.user.role || "").toLowerCase();

    if (userRole !== "company") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Only companies can update profile.",
      });
    }

    const companyId = req.user._id;

    const updatedCompany = await companyModel.findByIdAndUpdate(
      companyId,
      { ...req.body },
      { new: true }
    );

    if (!updatedCompany) {
      return res.status(404).json({
        success: false,
        message: "Company not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Company profile updated successfully",
      user: updatedCompany, // ✅ Changed from `company` to `user`
    });

  } catch (error) {
    console.error("Error updating company profile:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong while updating company profile",
    });
  }
};

  


export const loginController = async (req, res) => {
  try {
    console.log("🔹 Incoming Login Request:", req.body);

    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send({ success: false, message: "Email and Password are required" });
    }

    const formattedEmail = email.toLowerCase();
    console.log("🔹 Checking user for email:", formattedEmail);

    let user = await userModel.findOne({ email: formattedEmail });
    let userType = "student";

    if (!user) {
      user = await companyModel.findOne({ email: formattedEmail });
      if (user) {
        userType = "company";

        // ✅ Company approval check
        if (user.status !== "Approved") {
          return res.status(403).send({
            success: false,
            message: "Your account is not approved yet. Please wait for TPO approval.",
          });
        }
      }
    }

    if (!user) {
      user = await volunteerModel.findOne({ email: formattedEmail });
      if (user) {
        userType = "volunteer";

        // ✅ Volunteer approval check
        if (user.status !== "Approved") {
          return res.status(403).send({
            success: false,
            message: "Your account is not approved yet. Please wait for TPO approval.",
          });
        }
      }
    }

    if (!user) {
      return res.status(404).send({ success: false, message: "User not found" });
    }

    console.log("✅ User Found:", user);

    const match = await comparePassword(password, user.password);
    if (!match) {
      return res.status(400).send({ success: false, message: "Invalid Password" });
    }

    // ✅ Check if student is inactive based on academicYear
    if (userType === "student" && user.academicYear) {
      const currentYear = new Date().getFullYear();
      if (currentYear - parseInt(user.academicYear) >= 1 && parseInt(user.academicYear) !== currentYear) {
        return res.status(403).send({
          success: false,
          message: "Your account is inactive. Please contact TPO.",
        });
      }
    }

    // ✅ JWT Token
    const token = JWT.sign({ _id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

    // ✅ Prepare user data
    const userData = {
      _id: user._id,
      name: user.name || user.hrName,
      email: user.email,
      role: user.role,
      phone: user.phone,
    };

    if (userType === "company") {
      userData.website = user.website || "";
      userData.hrName = user.hrName || "";
      userData.companyName = user.companyName || "";
    } else if (userType === "student") {
      userData.registrationno = user.registrationno;
      userData.branch = user.branch;
      userData.academicYear = user.academicYear;
      userData.resume = user.resume;
    } else if (userType === "volunteer") {
      userData.volunteerID = user.volunteerID || "";
    }

    console.log("✅ User Data Sent to Frontend:", userData);

    res.status(200).send({
      success: true,
      message: "Login successful",
      user: userData,
      token,
    });
  } catch (error) {
    console.error("🚨 Login Error:", error);
    res.status(500).send({ success: false, message: "Error in login", error: error.message });
  }
};

  
//forgotPasswordController

export const forgotPasswordController = async (req, res) => {
  try {
      const { email, answer, newPassword } = req.body;

      if (!email) return res.status(400).send({ message: "Email is required" });
      if (!answer) return res.status(400).send({ message: "Answer is required" });
      if (!newPassword) return res.status(400).send({ message: "New Password is required" });

      // Check in all models
      let user = await userModel.findOne({ email, answer }) || 
                 await companyModel.findOne({ email, answer }) || 
                 await volunteerModel.findOne({ email, answer });

      if (!user) {
          return res.status(404).send({
              success: false,
              message: "Wrong Email or Answer",
          });
      }

      const hashed = await hashPassword(newPassword);
      await userModel.findByIdAndUpdate(user._id, { password: hashed });

      res.status(200).send({
          success: true,
          message: "Password Reset Successfully",
      });
  } catch (error) {
      console.error("🚨 Forgot Password Error:", error);
      res.status(500).send({
          success: false,
          message: "Something went wrong",
          error: error.message,
      });
  }
};


//test controller 
export const testController = (req, res) => {
    try {
        res.send("Protected Routes");
    } catch (error) {
        console.log(error);
        res.send({ error });
    }
};

//authcontroller.js