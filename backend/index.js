const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();

// ======================================
// Paths
// ======================================

const uploadsDir = path.join(__dirname, "uploads");
const frontendPath = path.join(
    __dirname,
    "../frontend/dist/frontend/browser"
);

// Ensure uploads folder exists
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// ======================================
// Load Environment Variables
// ======================================

dotenv.config({
    path: "config.env"
});

console.log("Secret key loaded:", !!process.env.secret_key);

// ======================================
// Middleware
// ======================================

app.use(cors());
app.use(express.json());

// Serve uploaded files
app.use("/uploads", express.static(uploadsDir));

// ======================================
// API Routes
// ======================================

const authRoute = require("./routes/auth.route");
app.use("/auth", authRoute);

const profileRoute = require("./routes/profile.route");
app.use("/", profileRoute);

const taskRoute = require("./routes/task.route");
app.use("/tasks", taskRoute);

// ======================================
// Serve Angular Frontend
// ======================================

app.use(express.static(frontendPath));

// Angular fallback
app.use((req, res, next) => {
    if (
        req.method === "GET" &&
        !req.path.startsWith("/auth") &&
        !req.path.startsWith("/tasks") &&
        !req.path.startsWith("/uploads")
    ) {
        return res.sendFile(
            path.join(frontendPath, "index.html")
        );
    }

    next();
});

// ======================================
// Error Handler
// ======================================

const errorHandler = require("./middlewares/errorHandler.middleware");
app.use(errorHandler);

// ======================================
// Database Connection
// ======================================

mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log("Database connected");
    })
    .catch((err) => {
        console.log("Database connection error:", err);
    });

// ======================================
// Start Server
// ======================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});