// middlewares/errorHandler.middleware.js
const errorHandler = (err, req, res, next) => {

    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({
            success: false,
            msg: messages.join(", ")
        });
    }

    if (err.code === 11000) {
        return res.status(400).json({
            success: false,
            msg: "Duplicate field value"
        });
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            msg: `Invalid value for ${err.path}`
        });
    }

    console.error(err);
    res.status(500).json({
        success: false,
        msg: "Server error"
    });
};

module.exports = errorHandler;