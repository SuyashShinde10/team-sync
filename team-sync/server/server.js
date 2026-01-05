require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors()); // Allow Frontend to communicate
app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Handle JSON data
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Database Connection (Logic from your provided snippet)
// We will move this to a dedicated db file in the next step, 
// but for now, we test the connection here.
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/team-sync')
  .then(() => {
    console.log('DB Connected Successfully');
  })
  .catch((err) => {
    console.log('DB Connection Error:', err);
  });

// Basic Health Check Route
app.get("/", (req, res) => {
  res.send("Team-Sync Server is Running...");
});

// Server Listen
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});