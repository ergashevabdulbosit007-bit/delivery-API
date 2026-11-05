const express = require("express")
const router = express.Router()
const courierController = require("../controllers/courierController")
const validate = require("../middlewares/validate")
const validateObjectId = require("../middlewares/validateObjectId")
const { authMiddleware } = require("../middlewares/authMiddleware")
const { authorizeRoles } = require("../middlewares/roleMiddleware")
const { createCourierSchema, updateCourierSchema } = require("../validators/courierValidator")
router.use(authMiddleware)

router.param("id", validateObjectId)
router.get("/", courierController.getCouriers)
router.get("/:id", courierController.getCourierById)
router.post("/", authorizeRoles("admin"), validate(createCourierSchema), courierController.createCourier)
router.put("/:id", authorizeRoles("admin"), validate(updateCourierSchema), courierController.updateCourier)
router.delete("/:id", authorizeRoles("admin"), courierController.deleteCourier)

module.exports = router
