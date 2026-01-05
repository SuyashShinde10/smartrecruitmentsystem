import express from "express";
import AdminUpdate from "../models/AdminUpdate.js";

const router = express.Router();

// POST new update
router.post("/", async (req, res) => {
  try {
    const { title, content, postTo } = req.body;

    // Basic validation for required fields
    if (!title || !content || !postTo) {
      return res.status(400).json({ message: "Title, content, and postTo are required." });
    }

    // Validate postTo field
    const allowedPostTo = ["volunteer", "student", "both"];

    if (!allowedPostTo.includes(postTo)) {
      return res.status(400).json({ message: "Invalid value for postTo. Allowed values are 'student', 'volunteer', or 'both'." });
    }

    // Create the expiry date as 15 days after the current time
    const createdAt = new Date();
    const expiry = new Date(createdAt.getTime() + 15 * 24 * 60 * 60 * 1000); // 15 days later

    // Create the new update document
    const newUpdate = new AdminUpdate({
      title,
      content,
      postTo,
      createdAt,
      expiry
    });

    // Save the update to the database
    await newUpdate.save();

    // Return the created update
    res.status(201).json(newUpdate);
  } catch (err) {
    console.error("Error creating update:", err);
    res.status(500).json({ message: "Server error while creating update" });
  }
});

// GET all active updates with pagination
router.get("/", async (req, res) => {
  try {
    const now = new Date();
    const { page = 1, limit = 10 } = req.query; // Default to page 1 and limit 10

    // Calculate skip and limit for pagination
    const skip = (page - 1) * limit;

    // Find updates that are not expired
    const updates = await AdminUpdate.find({ expiry: { $gt: now } })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Return the active updates
    res.json(updates);
  } catch (err) {
    console.error("Error fetching updates:", err);
    res.status(500).json({ message: "Server error while fetching updates" });
  }
});

// DELETE an update by ID
router.delete("/:id", async (req, res) => {
  try {
    // Find and delete the update by its ID
    const update = await AdminUpdate.findByIdAndDelete(req.params.id);
    
    // If no update found, return a 404 error
    if (!update) {
      return res.status(404).json({ message: "Update not found" });
    }
    
    // Return success message after deletion
    res.json({ message: "Update deleted" });
  } catch (err) {
    console.error("Error deleting update:", err);
    res.status(500).json({ message: "Server error while deleting update" });
  }
});

export default router;
