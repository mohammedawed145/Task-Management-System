const mongoose = require("mongoose")
const bcrypt = require("bcrypt");

// =============================
// User Schema
// =============================

const userSchema = new mongoose.Schema(
    {

        // User name
        name: {
            type: String,
            required : [true, "Name is required"],
            minlength: [3, "Name must be at least 3 characters"],
            maxlength: [50, "Name cannot exceed 50 characters"]
        },

        // User email
        // unique means that two users cannot
        // have the same email
       email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, "Invalid email format"]
        },

        // User password
        // We will hash this password later
        // using bcrypt before saving it
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters"]
        },

        // User age is optional
        age: {
            type: Number,
            min: [1, "Age must be positive"]
        }, 

    },
    {
        timestamps: true
    }
)


// ====================================
// Hash Password Before Save
// ====================================

userSchema.pre("save", async function() {

    if (!this.isModified("password")){
        return ;
    }

    // Password encryption

    this.password = await bcrypt.hash(this.password, 10);

    
});


// =================================
// Compare Password
// =================================

userSchema.methods.comparePassword = async function (password) {

    return await bcrypt.compare(
        password, 
        this.password
    );
    
};

// ======================================
// Export User Model
// =====================================

module.exports = mongoose.model("User", userSchema)