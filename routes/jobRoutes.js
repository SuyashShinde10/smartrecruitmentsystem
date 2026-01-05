// routes/jobRoutes.js


import express from "express";
//import { requireSignIn } from "../middlewares/authMiddleware.js"; // ✅ Use this
import { postJobController,getAllJobsController } from "../controllers/jobController.js";
import { getJobsByCompany } from "../controllers/jobController.js";

import { getSelectedStudentsByJob } from '../controllers/jobApplicationController.js'//today april




const router = express.Router();

router.post("/post",  postJobController); // ✅ Protect this route

// ✅ GET all jobs
router.get("/all", getAllJobsController);

router.get("/company/:companyId", getJobsByCompany);//aded today 




  // In your jobRoutes.js or applicationRoutes.js aded today
  router.get("/results/:jobId", getSelectedStudentsByJob);


 
  

 

export default router;

// routes/jobRoutes.js
/*import express from "express";
import { postJobController, getAllJobsController } from "../controllers/jobController.js";
import { requireSignIn } from "../middlewares/authMiddleware.js"; // ✅ Use this

const router = express.Router();

router.post("/post", requireSignIn, postJobController); // ✅ Protect this route
router.get("/all", getAllJobsController); // ✅ Add this

export default router;*/
/*import express from "express";
import { postJobController, getAllJobsController, getMyJobsController } from "../controllers/jobController.js";

//import { requireSignIn } from "../middlewares/authMiddleware.js";

const router = express.Router(); // ✅ THIS IS MISSING IN YOUR FILE

// Routes
router.post("/post",  postJobController);
router.get("/all", getAllJobsController);
router.get("/my-jobs", getMyJobsController);


export default router; // ✅ Ensure you export the router*/
//jobRoutes