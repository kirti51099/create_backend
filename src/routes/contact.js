const router = require('express').Router();
const Message = require('../models/Message');

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'name, email, message required' });
    }
    const doc = await Message.create({ name, email, phone, subject, message });
    console.log('Contact saved:', doc._id);
    return res.status(201).json({ ok: true, id: doc._id });
  } catch (e) {
    console.error('Contact save error:', e);
    return res.status(500).json({ error: 'Failed to save message' });
  }
});

module.exports = router;
