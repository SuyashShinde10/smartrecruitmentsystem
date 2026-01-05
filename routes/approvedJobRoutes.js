/*import express from 'express';
import { approveJob } from '../controllers/approvedJobController.js';

const router = express.Router();

// Ensure this route is correctly defined
router.post('/approve/:id', approveJob);

export default router;
*/

import express from 'express';
import { approveJob, getAllApprovedJobs } from '../controllers/approvedJobController.js';

const router = express.Router();

router.post('/approve/:id', approveJob);
router.get('/', getAllApprovedJobs); // <-- this is the GET route for approved jobs


 

export default router;
