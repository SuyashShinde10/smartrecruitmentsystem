import express from 'express';
import { saveDrive, getAllDrives } from '../controllers/placementDriveController.js';


const router = express.Router();

router.post('/save-drive', saveDrive);
router.get('/drives', getAllDrives);



export default router;
