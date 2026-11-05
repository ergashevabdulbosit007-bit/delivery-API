const express = require("express")
const router = express.Router()
const orderController = require("../controllers/orderController")
const validate = require("../middlewares/validate")
const validateObjectId = require("../middlewares/validateObjectId")
const { authMiddleware } = require("../middlewares/authMiddleware")
const { authorizeRoles } = require("../middlewares/roleMiddleware")
const { createOrderSchema, updateOrderSchema } = require("../validators/orderValidator")
router.use(authMiddleware)

router.param("id", validateObjectId)
router.get("/stats", authorizeRoles("admin", "manager"), orderController.getOrderStats)
router.get("/", orderController.getOrders)
router.get("/:id", orderController.getOrderById)
router.post("/", authorizeRoles("admin", "manager"), validate(createOrderSchema), orderController.createOrder)
router.put("/:id", authorizeRoles("admin", "manager"), validate(updateOrderSchema), orderController.updateOrder)
router.delete("/:id", authorizeRoles("admin"), orderController.deleteOrder)

module.exports = router
