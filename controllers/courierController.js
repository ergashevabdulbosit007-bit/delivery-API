const Courier = require("../models/Courier")

exports.getCouriers = async (req, res, next) => {
    try {
        const couriers = await Courier.find().sort({ _id: -1 })
        res.status(200).json(couriers)
    } catch (error) {
        next(error)
    }
}

exports.getCourierById = async (req, res, next) => {
    try {
        const courier = await Courier.findById(req.params.id)

        if (!courier) {
            return res.status(404).json({ message: "Kuryer topilmadi!" })
        }

        res.status(200).json(courier)
    } catch (error) {
        next(error)
    }
}

exports.createCourier = async (req, res, next) => {
    try {
        const courier = await Courier.create(req.body)
        res.status(201).json(courier)
    } catch (error) {
        next(error)
    }
}

exports.updateCourier = async (req, res, next) => {
    try {
        const courier = await Courier.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        })

        if (!courier) {
            return res.status(404).json({ message: "Kuryer topilmadi!" })
        }

        res.status(200).json(courier)
    } catch (error) {
        next(error)
    }
}

exports.deleteCourier = async (req, res, next) => {
    try {
        const courier = await Courier.findByIdAndDelete(req.params.id)

        if (!courier) {
            return res.status(404).json({ message: "Kuryer topilmadi!" })
        }

        res.status(200).json({ message: "Kuryer o'chirildi!" })
    } catch (error) {
        next(error)
    }
}
