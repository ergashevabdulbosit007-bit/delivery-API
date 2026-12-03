const express = require("express")
const router = express.Router()
const orderController = require("../controllers/orderController")
const validate = require("../middlewares/validate")
const validateObjectId = require("../middlewares/validateObjectId")
const { createOrderSchema, updateOrderSchema } = require("../validators/orderValidator")

router.param("id", validateObjectId)

router.get("/stats", orderController.getOrderStats)
router.get("/", orderController.getOrders)
router.get("/:id", orderController.getOrderById)
router.post("/", validate(createOrderSchema), orderController.createOrder)
router.put("/:id", validate(updateOrderSchema), orderController.updateOrder)
router.delete("/:id", orderController.deleteOrder)

module.exports = router
