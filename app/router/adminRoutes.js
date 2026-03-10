const express = require("express")
const router = express.Router()

const adminController = require("../controller/adminController")

const {AuthCheck} = require("../middleware/AuthCheck")
const adminMiddleware = require("../middleware/adminMiddleware")

router.get(
    "/admin/dashboard",
    AuthCheck,
    adminMiddleware,
    adminController.dashboard
)

module.exports = router