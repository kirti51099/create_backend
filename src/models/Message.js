const mongoose = require('mongoose');

const MessageSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, required: true, trim: true },
  phone:   { type: String, default: '' },
  subject: { type: String, default: '' },
  message: { type: String, required: true },
  read:    { type: Boolean, default: false }
}, { timestamps: true });

// Use a fixed collection name so both routes hit the SAME place.
module.exports = mongoose.model('Message', MessageSchema, 'messages');
