// src/models/Course.js
const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  department: { type: String, trim: true },
  duration: { type: String, trim: true },
  description: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Course', CourseSchema);
