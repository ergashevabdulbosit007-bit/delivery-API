exports.notFound = (req, res) => {
    res.status(404).json({ message: `Route topilmadi: ${req.method} ${req.originalUrl}` })
}
exports.errorHandler = (err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ message: "JSON formati noto'g'ri" })
    }

    if (err.name === "CastError") {
        return res.status(400).json({ message: "Noto'g'ri ID yoki qiymat formati" })
    }

    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: "Validatsiya xatosi",
            errors: Object.values(err.errors).map((e) => e.message)
        })
    }

    if (err.code === 11000) {
        return res.status(409).json({ message: "Bunday ma'lumot allaqachon mavjud" })
    }

    console.error(err)
    res.status(500).json({ message: "Serverda xatolik yuz berdi" })
}
