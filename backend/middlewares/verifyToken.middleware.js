const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    console.log("VERIFY TOKEN MIDDLEWARE RUNNING");

    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    // Check if token exists
    if (!authHeader) {
        return res.status(401).json({
            success: false,
            msg: "Token not found. Please login first."
        });
    }

    try {

        // Authorization format:
        // Bearer TOKEN
        const token = authHeader.startsWith("Bearer ")
            ? authHeader.split(" ")[1]
            : authHeader;


        // Verify token
        const payload = jwt.verify(
            token,
            process.env.secret_key
        );

        // Save logged-in user information
        // so other controllers can use it
        req.user = payload;

        // Continue to the next middleware/controller
        next();

    } catch (err) {
        console.log("JWT ERROR:", err.message);

        return res.status(401).json({
            success: false,
            msg: "Invalid or expired token"
        });

    }
};

module.exports = verifyToken;