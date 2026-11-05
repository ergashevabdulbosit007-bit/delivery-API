const Order = require("../models/Order")
const Courier = require("../models/Courier")
const COURIER_POPULATE = { path: "courier", select: "fullname phone -_id" }

exports.getOrders = async (req, res, next) => {
    try {
        const orders = await Order.find().populate(COURIER_POPULATE).sort({ _id: -1 })
        res.status(200).json(orders)
    } catch (error) {
        next(error)
    }
}

exports.getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id).populate(COURIER_POPULATE)

        if (!order) {
            return res.status(404).json({ message: "Buyurtma topilmadi!" })
        }

        res.status(200).json(order)
    } catch (error) {
        next(error)
    }
}

exports.createOrder = async (req, res, next) => {
    try {
        if (req.body.courier) {
            const courierExists = await Courier.exists({ _id: req.body.courier })

            if (!courierExists) {
                return res.status(404).json({ message: "Kuryer topilmadi!" })
            }
        }

        const order = await Order.create(req.body)
        res.status(201).json(order)
    } catch (error) {
        next(error)
    }
}

exports.updateOrder = async (req, res, next) => {
    try {
        if (req.body.courier) {
            const courierExists = await Courier.exists({ _id: req.body.courier })

            if (!courierExists) {
                return res.status(404).json({ message: "Kuryer topilmadi!" })
            }
        }

        const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        }).populate(COURIER_POPULATE)

        if (!order) {
            return res.status(404).json({ message: "Buyurtma topilmadi!" })
        }

        res.status(200).json(order)
    } catch (error) {
        next(error)
    }
}

exports.deleteOrder = async (req, res, next) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id)

        if (!order) {
            return res.status(404).json({ message: "Buyurtma topilmadi!" })
        }

        res.status(200).json({ message: "Buyurtma o'chirildi!" })
    } catch (error) {
        next(error)
    }
}
exports.getOrderStats = async (req, res, next) => {
    try {
        const stats = await Order.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } },
            { $sort: { count: -1, _id: 1 } }
        ])

        res.status(200).json(stats)
    } catch (error) {
        next(error)
    }
}
