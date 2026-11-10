const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

// Resolve the local env file relative to this file instead of process.cwd().
// This keeps the backend working when started from the repository root and
// when it is loaded as a Vercel serverless function.
dotenv.config({ path: path.join(__dirname, "config.env") });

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

// Keep one connection promise per serverless instance and wait for it before
// handling database-backed requests. Without this, Vercel can receive a
// register/login request while Mongoose is still connecting.
let dbConnectionPromise;

const connectToDatabase = async () => {
    if (!process.env.MONGO_URL) {
        throw new Error("MONGO_URL is not configured");
    }

    if (mongoose.connection.readyState === 1) {
        return;
    }

    if (!dbConnectionPromise) {
        dbConnectionPromise = mongoose.connect(process.env.MONGO_URL).catch((err) => {
            dbConnectionPromise = undefined;
            throw err;
        });
    }

    await dbConnectionPromise;
};

app.use(async (req, res, next) => {
    if (req.method === "OPTIONS") {
        return next();
    }

    try {
        await connectToDatabase();
        next();
    } catch (err) {
        console.error("Database connection error:", err.message);
        res.status(503).json({
            success: false,
            msg: "Database is unavailable. Please try again later."
        });
    }
});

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
