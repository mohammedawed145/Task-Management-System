const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

dotenv.config({ path: "config.env" });

const app = express();

// ================================
// Middleware
// ================================

app.use(cors());
app.use(express.json());

// ================================
// Uploads
// ================================

const uploadsDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use("/uploads", express.static(uploadsDir));

// ================================
// Routes
// ================================

const authRoute = require("./routes/auth.route");
const profileRoute = require("./routes/profile.route");
const taskRoute = require("./routes/task.route");

app.use("/auth", authRoute);
app.use("/profile", profileRoute);
app.use("/tasks", taskRoute);

// ================================
// Error Handler
// ================================

const errorHandler = require("./middlewares/errorHandler.middleware");

app.use(errorHandler);

// ================================
// Database
// ================================

mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log("Database connected");
    })
    .catch((err) => {
        console.log("Database connection error:", err);
    });

// ================================
// Local Development
// ================================

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
}

// ================================
// Vercel
// ================================

module.exports = app;