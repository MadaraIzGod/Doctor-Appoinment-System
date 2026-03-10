const express = require("express")
const router = express.Router()

const userController = require("../controller/userController")
const {AuthCheck} = require("../middleware/AuthCheck")

// Public pages
router.get("/", userController.home)

router.get("/register", userController.registerPage)

router.get("/login", userController.loginPage)

router.get("/verify-otp", userController.otpPage)


// Auth
router.post("/register", userController.register)

router.post("/verify-otp", userController.verifyOtp)

router.post("/login", userController.login)


// Protected
router.get("/dashboard", AuthCheck, userController.dashboard)


// Logout
router.get("/logout", userController.logout)

module.exports = router