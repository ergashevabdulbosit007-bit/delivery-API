const bcrypt = require("bcrypt")
const User = require("../models/User")
const generateToken = require("../utils/generateToken")
const generateOtp = require("../utils/generateOtp")
const sendEmail = require("../utils/sendEmail")
const { OTP_TTL_MS } = require("../utils/constants")

exports.register = async (req, res, next) => {
    try {
        const { fullname, email, password } = req.body
        const normalizedEmail = email.toLowerCase()

        const existingUser = await User.findOne({ email: normalizedEmail })

        if (existingUser) {
            return res.status(409).json({ message: "Bu email bilan avval ro'yxatdan o'tilgan!" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            fullname,
            email: normalizedEmail,
            password: hashedPassword
        })

        res.status(201).json({
            message: "Ro'yxatdan muvaffaqiyatli o'tdingiz!",
            user
        })
    } catch (error) {
        next(error)
    }
}

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email: email.toLowerCase() }).select("+password")
        if (!user) {
            return res.status(401).json({ message: "Email yoki parol noto'g'ri!" })
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            return res.status(401).json({ message: "Email yoki parol noto'g'ri!" })
        }

        res.status(200).json({
            message: "Tizimga muvaffaqiyatli kirdingiz!",
            token: generateToken(user),
            user
        })
    } catch (error) {
        next(error)
    }
}

exports.profile = async (req, res) => {
    res.status(200).json({ user: req.user })
}

exports.sendOtp = async (req, res, next) => {
    try {
        const user = await User.findOne({ email: req.body.email.toLowerCase() })

        if (!user) {
            return res.status(404).json({ message: "Foydalanuvchi topilmadi!" })
        }

        const otp = generateOtp()
        const hashedOtp = await bcrypt.hash(otp, 10)

        await User.updateOne(
            { _id: user._id },
            { $set: { otp: hashedOtp, otpExpires: new Date(Date.now() + OTP_TTL_MS) } }
        )

        try {
            await sendEmail({
                to: user.email,
                subject: "Tasdiqlash kodi (OTP)",
                text: `Sizning tasdiqlash kodingiz: ${otp}. Kod 5 daqiqa davomida amal qiladi.`
            })
        } catch (mailError) {
            console.error("Email yuborishda xato:", mailError.message)
            await User.updateOne({ _id: user._id }, { $unset: { otp: "", otpExpires: "" } })

            return res.status(500).json({ message: "Emailga OTP yuborib bo'lmadi!" })
        }

        res.status(200).json({ message: "OTP emailingizga yuborildi!" })
    } catch (error) {
        next(error)
    }
}

exports.verifyOtp = async (req, res, next) => {
    try {
        const { email, otp } = req.body

        const user = await User.findOne({ email: email.toLowerCase() }).select("+otp +otpExpires")

        if (!user) {
            return res.status(404).json({ message: "Foydalanuvchi topilmadi!" })
        }

        if (!user.otp || !user.otpExpires) {
            return res.status(400).json({ message: "OTP so'ralmagan yoki allaqachon ishlatilgan!" })
        }

        if (user.otpExpires < new Date()) {
            return res.status(400).json({ message: "OTP muddati tugagan! Yangi OTP so'rang." })
        }

        const isMatch = await bcrypt.compare(otp, user.otp)

        if (!isMatch) {
            return res.status(400).json({ message: "OTP noto'g'ri!" })
        }
        await User.updateOne(
            { _id: user._id },
            { $set: { isVerified: true }, $unset: { otp: "", otpExpires: "" } }
        )

        res.status(200).json({ message: "Email muvaffaqiyatli tasdiqlandi!" })
    } catch (error) {
        next(error)
    }
}
