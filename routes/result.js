import express from "express";
import Result from "../models/Result.js";
import { getResultsController,getResults } from "../controllers/resultController.js";
import ApprovedJob from "../models/ApprovedJob.js"; 
import JobApplication from "../models/JobApplication.js";


const router = express.Router();

// Create Result Route
router.post("/create", async (req, res) => {
  try {
    const {
      companyId,
      companyName,
      jobTitle,
      salaryPackage,
      jobId,
      selectedStudents,
    } = req.body;

    // Basic validation
    if (
      !companyId ||
      !companyName ||
      !jobTitle ||
      !salaryPackage ||
      !jobId ||
      !selectedStudents ||
      !selectedStudents.length
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required, and selected students cannot be empty.",
      });
    }

    // Create new Result document
    const result = new Result({
      companyId,
      companyName,
      jobTitle,
      salaryPackage,
      jobId,
      selectedStudents,
    });

    await result.save();

    res.status(201).json({
      success: true,
      message: "Result created successfully",
      result,
    });
  } catch (err) {
    console.error("Server Error:", err);
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: err.message,
    });
  }
});

// GET route to fetch all results
router.get("/", getResultsController);


// Route to get results by companyId and jobId
router.get('/results', getResults);








export default router;
//rsltroute