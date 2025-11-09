// backend/scripts/createAdmin.js
// Run: node scripts/createAdmin.js
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("../src/models/User"); // path matches your earlier file

async function run() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/collegeDB";
    await mongoose.connect(MONGODB_URI);

    const email = "admin@dypcet.edu.in";
    const plain = "Admin@123";

    // hash password
    const hash = await bcrypt.hash(plain, 10);

    // Check if user exists
    const existing = await User.findOne({ email });
    if (existing) {
      console.log("Admin already exists — updating passwordHash and role if needed.");
      await User.updateOne(
        { _id: existing._id },
        { $set: { passwordHash: hash, role: existing.role || "admin" } }
      );
      console.log("✅ Admin updated (password reset).");
      process.exit(0);
    }

    // Create new admin (use passwordHash field required by schema)
    const admin = new User({
      name: "Site Admin",
      email,
      passwordHash: hash,
      role: "admin",
    });

    await admin.save();
    console.log("✅ Admin created successfully!");
    console.log(`Login: ${email}  Password: ${plain}`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating admin:", err && err.message ? err.message : err);
    process.exit(1);
  }
}

run();
