const cors = require("cors")
require("dotenv").config()
const express = require("express")
const connectDB = require("./config/db")
const authRouter = require("./routes/authRoutes")
const courierRouter = require("./routes/courierRoutes")
const orderRouter = require("./routes/orderRoutes")
const { notFound, errorHandler } = require("./middlewares/errorMiddleware")

if (!process.env.JWT_SECRET || !process.env.MONGO_URI) {
    console.log("JWT_SECRET va MONGO_URI .env faylida ko'rsatilishi shart!")
    process.exit(1)
}

const app = express()

app.use(express.json())
app.use(cors())

app.use(authRouter)                  
app.use("/couriers", courierRouter)
app.use("/orders", orderRouter)

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 3000

connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server ${PORT}-portda ishlayapti`))
})
