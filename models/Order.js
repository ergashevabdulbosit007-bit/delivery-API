const mongoose = require("mongoose")
const { ORDER_STATUSES } = require("../utils/constants")

const orderSchema = new mongoose.Schema({
    customerName: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ORDER_STATUSES, default: "pending" },
    isPaid: { type: Boolean, default: false },
    courier: { type: mongoose.Schema.Types.ObjectId, ref: "Courier" }
}, { versionKey: false })

module.exports = mongoose.model("Order", orderSchema)
