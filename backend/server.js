const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require("path");

dotenv.config();

const authRoutes = require('./routes/auth');
const notesRoutes = require("./routes/notes");
const adminRoutes = require("./routes/admin");
const helpdeskRoutes = require("./routes/helpdesk");
const workshopsRoutes = require("./routes/workshops");
const goodworksRouter = require("./routes/goodworks");
const risingStarsRoutes = require("./routes/risingstars");
const alumniRoutes = require("./routes/alumni");
const brightStudentsRoutes = require("./routes/brightStudents");

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/auth', authRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/helpdesk", helpdeskRoutes);
app.use("/api/workshops", workshopsRoutes);
app.use("/api/goodworks", goodworksRouter);
app.use("/api/rising-stars", risingStarsRoutes);
app.use("/api/alumni", alumniRoutes);
app.use("/api/brightstudents", brightStudentsRoutes);
app.use("/api/profile", require("./routes/profile"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
