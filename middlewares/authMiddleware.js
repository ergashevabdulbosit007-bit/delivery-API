const jwt = require("jsonwebtoken")
const User = require("../models/User")
exports.authMiddleware = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "Token yuborilmagan! Authorization: Bearer <token>" })
        }

        const token = authHeader.split(" ")[1]

        let decoded
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET)
        } catch (error) {
            const message = error.name === "TokenExpiredError" ? "Token muddati tugagan!" : "Token yaroqsiz!"
            return res.status(401).json({ message })
        }
        const user = await User.findById(decoded.id)

        if (!user) {
            return res.status(401).json({ message: "Foydalanuvchi topilmadi, qayta login qiling!" })
        }

        req.user = user
        next()
    } catch (error) {
        next(error)
    }
}
