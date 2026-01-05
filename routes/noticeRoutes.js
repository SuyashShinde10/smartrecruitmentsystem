import express from 'express';
import Notice from '../models/Notice.js';

const router = express.Router();

// POST: Create notice
router.post('/add', async (req, res) => {
  try {
    const notice = new Notice(req.body);
    await notice.save();
    res.status(201).json(notice);
  } catch (err) {
    res.status(400).json({ error: 'Error saving notice' });
  }
});
// GET: Get all notices (optionally filtered by company)
router.get('/all', async (req, res) => {
  try {
    const { company } = req.query;

    let filter = {};
    if (company) {
      filter.company = company; // only match notices by this company
    }

    const notices = await Notice.find(filter).sort({ _id: -1 });
    res.status(200).json(notices);
  } catch (err) {
    res.status(500).json({ error: 'Error fetching notices' });
  }
});

// DELETE: Delete notice by ID
router.delete('/:id', async (req, res) => {
  try {
    await Notice.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Notice deleted' });
  } catch (err) {
    res.status(400).json({ error: 'Delete failed' });
  }
});

export default router;