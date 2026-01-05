import express from "express";
import { saveFilteredApplications,getFilteredApplications } from "../controllers/filteredApplicationController.js";

import { checkIfApplicationsSent,getFilteredApplicationsByCompany } from "../controllers/filteredApplicationController.js";



const router = express.Router();

// Route: /api/saveFilteredApplications
router.post("/saveFilteredApplications", saveFilteredApplications);

// Route to fetch filtered applications by jobId
router.get("/filteredApplications/:jobId", getFilteredApplications);

router.get("/checkSent/:jobId", checkIfApplicationsSent);
// 👇 NEW route for fetching by company ID
router.get("/filteredApplications/company/:companyId", getFilteredApplicationsByCompany);





  
  
export default router;
