const express = require("express")
const router = express.Router()
const authController = require("../controllers/authController")
const validate = require("../middlewares/validate")
const { authMiddleware } = require("../middlewares/authMiddleware")
const {
    registerSchema,
    loginSchema,
    sendOtpSchema,
    verifyOtpSchema
} = require("../validators/authValidator")

router.post("/register", validate(registerSchema), authController.register)
router.post("/login", validate(loginSchema), authController.login)
router.get("/profile", authMiddleware, authController.profile)
router.post("/send-otp", validate(sendOtpSchema), authController.sendOtp)
router.post("/verify-otp", validate(verifyOtpSchema), authController.verifyOtp)

module.exports = router
