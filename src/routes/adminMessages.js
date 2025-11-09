// src/routes/adminMessages.js
const router = require('express').Router();
const Message = require('../models/Message');
const ensureJwt = require('../middleware/ensureJwt');

// All endpoints below require JWT
router.use(ensureJwt);

// GET /api/admin/messages?limit=&page=
router.get('/', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 10, 50);
    const page  = Math.max(parseInt(req.query.page)  || 1, 1);
    const skip  = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Message.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Message.countDocuments()
    ]);

    return res.json({ items, total, page, limit });
  } catch (e) {
    console.error('Admin fetch error:', e);
    return res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

// PATCH /api/admin/messages/:id/read { read: boolean }
router.patch('/:id/read', async (req, res) => {
  try {
    const msg = await Message.findByIdAndUpdate(
      req.params.id,
      { $set: { read: !!req.body.read } },
      { new: true }
    );
    if (!msg) return res.status(404).json({ error: 'Not found' });
    return res.json({ ok: true, item: msg });
  } catch {
    return res.status(500).json({ error: 'Failed to update' });
  }
});

// DELETE /api/admin/messages/:id
router.delete('/:id', async (req, res) => {
  try {
    const msg = await Message.findByIdAndDelete(req.params.id);
    if (!msg) return res.status(404).json({ error: 'Not found' });
    return res.json({ ok: true });
  } catch {
    return res.status(500).json({ error: 'Failed to delete' });
  }
});

module.exports = router;
