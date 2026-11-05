const mongoose = require("mongoose")

const courierSchema = new mongoose.Schema({
    fullname: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    vehicle: { type: String, required: true, trim: true } // bike, car, scooter ...
}, { versionKey: false })

module.exports = mongoose.model("Courier", courierSchema)
