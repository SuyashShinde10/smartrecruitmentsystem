import express from 'express';
import colors from 'colors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import connectDB from './config/db.js';
import authRoute from './routes/authRoute.js';
import cors from 'cors';
import companyRoutes from "./routes/companyRoute.js";
import volunteerRoutes from "./routes/volunteerRoute.js";
import jobRoutes from "./routes/jobRoutes.js";
import userRoutes from "./routes/userRoute.js";
import taskRoutes from './routes/Tasks.js';
import approvedJobRoutes from './routes/approvedJobRoutes.js';
import jobApplicationRoutes from './routes/jobApplicationRoutes.js';
import filteredApplicationRoutes from "./routes/filteredApplicationRoutes.js";
import resultRoutes from './routes/result.js';
import placementDriveRoutes from './routes/placementDriveRoutes.js';
import updateRoutes from './routes/adminUpdates.js';
import noticeRoutes from './routes/noticeRoutes.js';

 

import path from 'path';
import { fileURLToPath } from 'url';

// Configure environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Required for ES module __dirname
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API Routes
app.use('/api/v1/auth', authRoute);
app.use("/api/users", userRoutes);
app.use("/api/v1/company", companyRoutes);
app.use("/api/volunteer", volunteerRoutes);
app.use("/api/jobs", jobRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/approved-jobs', approvedJobRoutes);
app.use('/api', placementDriveRoutes);
app.use('/api', jobApplicationRoutes);
app.use("/api", filteredApplicationRoutes);
app.use('/api/results', resultRoutes);
app.use("/api/updates", updateRoutes);
app.use('/api/notices', noticeRoutes);



// Home Route
app.get('/', (req, res) => {
    res.send("<h1>Welcome to Smart Campus Recruitment</h1>");
});

// Start server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(
        `Server is running on ${process.env.DEV_MODE} mode on port ${PORT}`.bgCyan.white
    );
});
