// src/routes/courses.js
const express = require('express');
const router = express.Router();
const Course = require('../models/Course');

// PUBLIC: GET /api/courses
router.get('/', async (req, res) => {
  try {
    const items = await Course.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error('courses GET err', err);
    res.status(500).json({ error: 'Failed to list courses' });
  }
});

// ADMIN: POST /api/courses  (protected)
router.post('/', async (req, res) => {
  try {
    const { title, department, duration, description } = req.body || {};
    if (!title) return res.status(400).json({ error: 'title required' });
    const c = new Course({ title, department, duration, description });
    const saved = await c.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('courses POST err', err);
    res.status(500).json({ error: 'Failed to create course' });
  }
});

// ADMIN: DELETE /api/courses/:id
router.delete('/:id', async (req, res) => {
  try {
    const c = await Course.findByIdAndDelete(req.params.id);
    if (!c) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) {
    console.error('courses DELETE err', err);
    res.status(500).json({ error: 'Failed to delete' });
  }
});

module.exports = router;
