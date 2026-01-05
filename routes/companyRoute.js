import express from "express";
import {
  registerCompany,
  getAllCompanies,
  updateCompanyStatus,
} from "../controllers/companyController.js";

const router = express.Router();

// Register a new company
router.post("/register", registerCompany);

// Get all companies
router.get("/all", getAllCompanies);

// Update company status (approve/cancel)
router.put("/update-status/:id", updateCompanyStatus);

export default router;
