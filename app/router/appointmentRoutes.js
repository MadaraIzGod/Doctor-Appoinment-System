const express = require("express")
const router = express.Router()

const appointmentController = require("../controller/appointmentController")

const {AuthCheck} = require("../middleware/AuthCheck")
const adminMiddleware = require("../middleware/adminMiddleware")


/* =========================
   USER ROUTES
========================= */

router.post("/appointment", AuthCheck, appointmentController.bookAppointment)

router.get("/my-appointments", AuthCheck, appointmentController.renderMyAppointments)

router.post("/cancel-appointment/:id", AuthCheck, appointmentController.cancelAppointment)



/* =========================
   ADMIN ROUTES
========================= */

router.get("/admin/appointments",
AuthCheck,
adminMiddleware,
appointmentController.renderAllAppointments)

module.exports = router