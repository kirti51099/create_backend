// // backend/src/server.js
// require("dotenv").config();
// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const app = express();



// // routes
// const contactRouter = require("./routes/contact");
// const authRouter = require("./routes/auth");

// const authJwt=require('./middleware/authJwt');
// //const adminMessageRouter = require("./routes/adminMessages");

// const requireAdmin = require('./middleware/requireAdmin');
// const adminMessages = require('./routes/adminMessages');
// // ...



// //app.use(cors({ origin: true })); // allow all origins (dev). For production, set origin to your frontend URL
// app.use(express.json());
// app.use(require('cors')());

// app.use('/api/admin', requireAdmin, adminMessages);


// app.use("/api/contact", contactRouter);
// app.use("/api/auth", authRouter);
// //app.use("/api/admin/messages", adminMessagesRouter);
// // ...
// app.use('/api/admin/messages',ensureJwt, require('./routes/adminMessages'));
// // ...


// // connect to mongo
// const MONGO = process.env.MONGODB_URI;
// if (!MONGO) {
//   console.error("MONGODB_URI not set in .env");
//   process.exit(1);
// }
// mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
//   .then(()=> {
//     console.log("MongoDB connected");
//     const port = process.env.PORT || 5000;
//     app.listen(port, ()=> console.log("Backend server running on port", port));
//   })
//   .catch(err => {
//     console.error("DB connect error:", err.message || err);
//     process.exit(1);
//   });
// backend/src/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const contactRouter = require('./routes/contact');
const authRouter = require('./routes/auth');
const adminMessagesRouter = require('./routes/adminMessages');
const ensureJwt = require('./middleware/ensureJwt'); // <- make sure filename matches

const app = express();

// --- middleware
app.use(cors({ origin: ['http://localhost:5173'], credentials: false }));
app.use(express.json());

// --- public routes
app.use('/api/contact', require('./routes/contact'));
app.use('/api/auth',  require('./routes/auth'));

// --- protected routes
app.use('/api/admin/messages',  ensureJwt,require('./routes/adminMessages'));

// --- health (optional)
app.get('/api/health', (_req, res) => res.json({ ok: true }));

// --- connect DB and start
const MONGO = process.env.MONGODB_URI;
if (!MONGO) {
  console.error('MONGODB_URI not set in .env');
  process.exit(1);
}

mongoose
  .connect(MONGO)
  .then(() => {
   console.log("MongoDB connected to DB:", mongoose.connection.name); 
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log('Backend server running on port', port));
  })
  .catch((err) => {
    console.error('DB connect error:', err.message || err);
    process.exit(1);
  });

