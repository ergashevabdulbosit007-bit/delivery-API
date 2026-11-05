const { z } = require("zod")
const { ORDER_STATUSES } = require("../utils/constants")

const createOrderSchema = z.object({
    customerName: z.string().trim().min(2, "customerName kamida 2 ta belgidan iborat bo'lsin"),
    address: z.string().trim().min(3, "address kamida 3 ta belgidan iborat bo'lsin"),
    price: z.number().gt(0, "price 0 dan katta bo'lishi kerak"),
    status: z.enum(ORDER_STATUSES, {
        message: `status faqat quyidagilardan biri bo'lishi mumkin: ${ORDER_STATUSES.join(", ")}`
    }).optional(),
    isPaid: z.boolean().optional(),
    courier: z.string().regex(/^[0-9a-fA-F]{24}$/, "courier ID formati noto'g'ri").optional()
})

const updateOrderSchema = createOrderSchema.partial().refine(
    (data) => Object.keys(data).length > 0,
    { message: "Yangilash uchun kamida bitta maydon yuboring" }
)

module.exports = { createOrderSchema, updateOrderSchema }
