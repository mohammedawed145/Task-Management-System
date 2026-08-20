const express = require("express");

const router = express.Router();

const taskController = require("../controllers/task.controller");
const verifyToken = require("../middlewares/verifyToken.middleware");
const upload = require("../middlewares/upload.middleware");

// Get all tasks
router.get("/", verifyToken, taskController.getTasks);

// Create task
router.post("/", verifyToken, taskController.createTask);

// Upload attachment
router.post("/:id/attachment", verifyToken, upload.single("attachment"), taskController.uploadAttachment);

// Update task
router.put("/:id", verifyToken, taskController.updateTask);

// Delete task
router.delete("/:id", verifyToken, taskController.deleteTask);

module.exports = router;