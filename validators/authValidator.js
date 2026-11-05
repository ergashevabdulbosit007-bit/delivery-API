const { z } = require("zod")
const registerSchema = z.object({
    fullname: z.string().trim().min(1, "fullname majburiy"),
    email: z.string().trim().email("Email formati noto'g'ri"),
    password: z.string().min(6, "Parol kamida 6 ta belgidan iborat bo'lishi kerak")
})

const loginSchema = z.object({
    email: z.string().trim().email("Email formati noto'g'ri"),
    password: z.string().min(1, "Parol kiritilishi shart")
})

const sendOtpSchema = z.object({
    email: z.string().trim().email("Email formati noto'g'ri")
})

const verifyOtpSchema = z.object({
    email: z.string().trim().email("Email formati noto'g'ri"),
    otp: z.coerce.string().regex(/^[0-9]{6}$/, "OTP 6 xonali raqam bo'lishi kerak")
})

module.exports = { registerSchema, loginSchema, sendOtpSchema, verifyOtpSchema }
