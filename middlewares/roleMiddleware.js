exports.authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Avval tizimga kiring!" })
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: "Sizga bu amal uchun ruxsat yo'q!" })
        }

        next()
    }
}
