/*import express from "express";
import { getProfileController } from "../controllers/userController.js";
import { requireSignIn } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/profile", requireSignIn, getProfileController); // ✅ Protected profile route

export default router;*/

import express from "express";
import { getAllUsersController, getProfileController } from "../controllers/userController.js";
import { requireSignIn } from "../middlewares/authMiddleware.js";

const router = express.Router();

// GET all users
router.get("/all-users", getAllUsersController);

// GET profile for logged-in user
router.get("/profile", requireSignIn, getProfileController);

export default router;
