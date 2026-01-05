import companyModel from "../models/companyModel.js";
import { hashPassword } from "../helpers/authHelper.js";
import dotenv from "dotenv";

dotenv.config();

// Register a new company
export const registerCompany = async (req, res) => {
  try {
    const { email, password, phone, website, hrName, companyName } = req.body;

    if (!email || !password || !phone || !website || !hrName || !companyName) {
      return res.status(400).send({ success: false, message: "All fields are required" });
    }

    const existingCompany = await companyModel.findOne({ email: email.toLowerCase() });
    if (existingCompany) {
      return res.status(400).send({
        success: false,
        message: "Company already registered. Please log in.",
      });
    }

    const hashedPassword = await hashPassword(password);

    const company = new companyModel({
      email: email.toLowerCase(),
      password: hashedPassword,
      phone,
      website,
      hrName,
      companyName,
      role: 2,
      status: "Pending", // default status
    });

    await company.save();

    res.status(201).send({
      success: true,
      message: "Company registered successfully",
      company,
    });
  } catch (error) {
    console.error("Company Registration Error:", error);
    res.status(500).send({
      success: false,
      message: "Error in company registration",
      error: error.message,
    });
  }
};

// Get all registered companies
export const getAllCompanies = async (req, res) => {
  try {
    const companies = await companyModel.find();
    res.status(200).send({
      success: true,
      message: "All companies fetched successfully",
      companies,
    });
  } catch (error) {
    console.error("Fetch Companies Error:", error);
    res.status(500).send({
      success: false,
      message: "Error fetching companies",
      error: error.message,
    });
  }
};

// Update company status
export const updateCompanyStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!status || !['Approved', 'Cancelled'].includes(status)) {
      return res.status(400).send({
        success: false,
        message: "Invalid status value. Must be 'Approved' or 'Cancelled'.",
      });
    }

    const updatedCompany = await companyModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedCompany) {
      return res.status(404).send({
        success: false,
        message: "Company not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Company status updated successfully",
      company: updatedCompany,
    });
  } catch (error) {
    console.error("Update Status Error:", error);
    res.status(500).send({
      success: false,
      message: "Error updating company status",
      error: error.message,
    });
  }
};
