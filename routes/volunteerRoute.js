/*import express from "express";
import { registerVolunteer } from "../controllers/volunteerController.js"; // Only registration

const router = express.Router();

// Volunteer Registration Route
router.post("/register", registerVolunteer);

// No separate login route, as all users will use `/api/v1/auth/login`

export default router;*/

import express from "express";
import {
  registerVolunteer,
  updateVolunteerStatus,
  getAllVolunteers,
  getVolunteerProfile,
  
  updateVolunteerProfile,
} from "../controllers/volunteerController.js";
import { requireSignIn } from "../middlewares/authMiddleware.js"; // make sure this exists

const router = express.Router();

router.post("/register", registerVolunteer);

// Update volunteer status (Approved/Cancelled)
router.put("/update-status/:id", updateVolunteerStatus);


// 🔒 Protected profile routes
router.get("/profile", requireSignIn, getVolunteerProfile);
router.put("/profile", requireSignIn, updateVolunteerProfile);

// ✅ All volunteers (admin maybe)
router.get("/", getAllVolunteers);

export default router;
