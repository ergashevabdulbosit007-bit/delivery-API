const { z } = require("zod")

const createCourierSchema = z.object({
    fullname: z.string().trim().min(2, "fullname kamida 2 ta belgidan iborat bo'lsin"),
    email: z.string().trim().email("Email formati noto'g'ri"),
    phone: z.string().trim().regex(/^\+?[0-9]{9,15}$/, "Telefon raqami noto'g'ri (masalan: +998901234567)"),
    vehicle: z.string().trim().min(2, "vehicle kamida 2 ta belgidan iborat bo'lsin")
})

const updateCourierSchema = createCourierSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    { message: "Yangilash uchun kamida bitta maydon yuboring" }
)

module.exports = { createCourierSchema, updateCourierSchema }
