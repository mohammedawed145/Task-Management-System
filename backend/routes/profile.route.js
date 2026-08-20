const express = require("express");
const router = express.Router();

const profileController = require("../controllers/profile.controller");
const verifyToken = require("../middlewares/verifyToken.middleware");

// Get Profile
router.get(
    "/profile",
    verifyToken,
    profileController.getProfile
);

// Update Profile
router.put(
    "/profile",
    verifyToken,
    profileController.updateProfile
);

module.exports = router;