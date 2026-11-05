const mongoose = require("mongoose")
const { ROLES } = require("../utils/constants")

const userSchema = new mongoose.Schema({
    fullname: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ROLES, default: "user" },
    isVerified: { type: Boolean, default: false },
    otp: { type: String, select: false },          // bcrypt bilan hash qilingan OTP
    otpExpires: { type: Date, select: false }
}, { versionKey: false })
userSchema.set("toJSON", {
    transform: (doc, ret) => {
        delete ret.password
        delete ret.otp
        delete ret.otpExpires
        return ret
    }
})

module.exports = mongoose.model("User", userSchema)
