const User = require("../models/user.model");
const jwt = require("jsonwebtoken");

// ============================
// Register
// ============================

const register = async (req, res, next) => {
    try {
        // Get user data from request body
        const {name, email, password, age } = req.body;

        const normalizedEmail = email ? email.toLowerCase().trim() : "";

        // Check if email already exists
        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                msg: "Email already exists"
            });
        }

        // Create new user
        const user = new User({
            name, 
            email: normalizedEmail,
            password,
            age
        });

        // Save user in MongoDB
        await user.save();


        // Create JWT Token 
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email
            },
            process.env.secret_key || "fallback_secret_key",
            {
                expiresIn: "24h"
            }
        );

        // Send response
        res.status(201).json({
            success: true,
            msg: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age
            },
            token
        });

    } catch (err) {
        next(err);
    }   
};


// ======================================
// Login
// ======================================

const login = async (req, res, next) => {
    try {
        // Get email and password from request
        const {email, password} = req.body;
        const normalizedEmail = email ? email.toLowerCase().trim() : "";

        // Find user by email
        const user = await User.findOne({ email: normalizedEmail });

        // If user doesn't exist
        if (!user) {
            return res.status(401).json({
                success: false,
                msg: "Invalid email or password"
            });
        }

        // Compare entered password
        // with hashed password in MongoDB
        const isMatch = await user.comparePassword(password);

        // If password is wrong
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                msg: "Invalid email or password"
            });
        }

        // Create JWT token
        const token = jwt.sign(
            {
                id: user._id,
                email: user.email
            },
            process.env.secret_key || "fallback_secret_key",
            {
                expiresIn: "24h"
            }
        );

        // Send response
        res.status(200).json({
            success: true,
            msg: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age
            },
            token
        });

    } catch (err) {
        next(err);
    }
};

module.exports = {
    register,
    login
};