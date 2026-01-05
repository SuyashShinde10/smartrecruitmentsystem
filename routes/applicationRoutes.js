import express from 'express';
import { getApplicationsByCompany } from '../controllers/applicationController.js';
//import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/company/applications',  getApplicationsByCompany);

export default router;
