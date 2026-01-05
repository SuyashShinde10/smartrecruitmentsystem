import express from 'express';
import { Task } from '../models/Task.js';

const router = express.Router();

// POST: Create a new task (without assignedTo)
router.post('/', async (req, res) => {
  try {
    const { task, description, dueDate } = req.body;

    if (!task || !dueDate) {
      return res.status(400).json({ success: false, message: 'Task and due date are required.' });
    }

    const newTask = new Task({
      task,
      description,
      dueDate,
    });

    await newTask.save();
    res.status(201).json({ success: true, message: 'Task created successfully.', task: newTask });
  } catch (error) {
    console.error('Task creation error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET: Fetch all tasks
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json({ success: true, tasks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// PUT: Update task status
router.put('/:id', async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({ success: true, task: updatedTask });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE: Delete task by id
router.delete('/:id', async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
