const User = require("../models/user.model");

// GET /profile
const getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                msg: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (err) {
        next(err);
    }
};

// PUT /profile
const updateProfile = async (req, res, next) => {
    try {
        const { name, email, age } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                msg: "User not found"
            });
        }

        // Update only the fields that were sent
        if (name !== undefined) user.name = name;
        if (email !== undefined) {
    const normalizedEmail = email.toLowerCase().trim();
    const emailTaken = await User.findOne({ email: normalizedEmail, _id: { $ne: user._id } });
    if (emailTaken) {
        return res.status(400).json({ success: false, msg: "Email already in use" });
    }
    user.email = normalizedEmail;
}


        if (age !== undefined) user.age = age;

        await user.save();

        res.status(200).json({
            success: true,
            msg: "Profile updated successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age
            }
        });

    } catch (err) {
        next(err);
    }
};

module.exports = {
    getProfile,
    updateProfile
};