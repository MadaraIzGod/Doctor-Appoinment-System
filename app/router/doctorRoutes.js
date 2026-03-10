const express = require("express")
const router = express.Router()

const doctorController = require("../controller/doctorController")

const {AuthCheck} = require("../middleware/AuthCheck")
const adminMiddleware = require("../middleware/adminMiddleware")

/* =========================
   USER ROUTES
========================= */

router.get("/doctors", AuthCheck, doctorController.renderDoctors)

router.get("/doctor/:id", AuthCheck, doctorController.renderSingleDoctor)


/* =========================
   ADMIN ROUTES
========================= */

router.get("/admin/doctors", AuthCheck, adminMiddleware, doctorController.adminDoctors)

router.get("/admin/add-doctor", AuthCheck, adminMiddleware, doctorController.addDoctorPage)

router.post("/admin/create-doctor", AuthCheck, adminMiddleware, doctorController.createDoctor)

router.get("/admin/edit-doctor/:id", AuthCheck, adminMiddleware, doctorController.editDoctorPage)

router.post("/admin/update-doctor/:id", AuthCheck, adminMiddleware, doctorController.updateDoctor)

router.post("/admin/delete-doctor/:id", AuthCheck, adminMiddleware, doctorController.deleteDoctor)

module.exports = router