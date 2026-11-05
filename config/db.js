const mongoose = require("mongoose")

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Databaza ulandi!")
    } catch (error) {
        console.log("Databazaga ulanishda xato:", error.message)
        process.exit(1)
    }
}

module.exports = connectDB
