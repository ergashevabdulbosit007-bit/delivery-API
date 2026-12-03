
const express = require("express")
const router = express.Router()
const courierController = require("../controllers/courierController")
const validate = require("../middlewares/validate")
const validateObjectId = require("../middlewares/validateObjectId")
const { authorizeRoles } = require("../middlewares/roleMiddleware")
const { createCourierSchema, updateCourierSchema } = require("../validators/courierValidator")

router.param("id", validateObjectId)

router.get("/", courierController.getCouriers)
router.get("/:id", courierController.getCourierById)
router.post("/", validate(createCourierSchema), courierController.createCourier)
router.put("/:id", validate(updateCourierSchema), courierController.updateCourier)
router.delete("/:id", courierController.deleteCourier)

module.exports = router
