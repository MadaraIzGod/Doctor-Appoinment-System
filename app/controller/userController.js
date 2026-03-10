const { hsahePassword, comparePassword } = require('../middleware/AuthCheck');
const User = require('../model/UserModel')
const jwt = require('jsonwebtoken')
const sendEmailVerificationOTP = require('../helper/sendEmailOtp');
const EmailVerifyModel = require('../model/otpModel')

class userController {

    /* =========================
       RENDER PAGES
    ========================= */

    async home(req, res) {
        res.render("user/home")
    }

    async registerPage(req, res) {
        res.render("user/register")
    }

    async loginPage(req, res) {
        res.render("user/login")
    }

    async otpPage(req, res) {
        res.render("user/verifyOtp")
    }

    async dashboard(req, res) {
        res.render("user/dashboard", {
            user: req.user
        })
    }


    /* =========================
       REGISTER
    ========================= */

    async register(req, res) {

        try {

            const { username, email, password, role } = req.body

            if (!username || !email || !password) {
                return res.render("user/register", {
                    message: "All fields are required"
                })
            }

            const existUser = await User.findOne({ email })

            if (existUser) {
                return res.render("user/register", {
                    message: "User already exists"
                })
            }

            const hashedPassword = hsahePassword(password)

            const user = await new User({
                username,
                email,
                password: hashedPassword,
                role: role || "user"
            }).save()

            // SEND OTP EMAIL
            await sendEmailVerificationOTP(req, user)

            res.render("user/verifyOtp", {
                email: user.email,
                message: "OTP sent to your email"
            })

        } catch (error) {

            console.log(error)

        }

    }


    /* =========================
       VERIFY OTP
    ========================= */

    async verifyOtp(req, res) {

        try {

            const { email, otp } = req.body

            if (!email || !otp) {
                return res.render("user/verifyOtp", {
                    message: "All fields are required"
                })
            }

            const existingUser = await User.findOne({ email })

            if (!existingUser) {
                return res.render("user/verifyOtp", {
                    message: "Email doesn't exist"
                })
            }

            if (existingUser.is_verified) {
                return res.render("user/login", {
                    message: "Email already verified"
                })
            }

            const emailVerification = await EmailVerifyModel.findOne({
                userId: existingUser._id,
                otp
            })

            if (!emailVerification) {

                await sendEmailVerificationOTP(req, existingUser)

                return res.render("user/verifyOtp", {
                    message: "Invalid OTP. New OTP sent."
                })

            }

            const currentTime = new Date()

            const expirationTime = new Date(
                emailVerification.createdAt.getTime() + 15 * 60 * 1000
            )

            if (currentTime > expirationTime) {

                await sendEmailVerificationOTP(req, existingUser)

                return res.render("user/verifyOtp", {
                    message: "OTP expired. New OTP sent."
                })

            }

            existingUser.is_verified = true
            await existingUser.save()

            await EmailVerifyModel.deleteMany({
                userId: existingUser._id
            })

            res.redirect("/login")

        } catch (error) {

            console.log(error)

        }

    }


    /* =========================
       LOGIN
    ========================= */

    async login(req, res) {

        try {

            const { email, password } = req.body

            if (!email || !password) {
                return res.render("user/login", {
                    message: "All fields required"
                })
            }

            const user = await User.findOne({ email })

            if (!user) {
                return res.render("user/login", {
                    message: "User not found"
                })
            }

            if (!user.is_verified) {
                return res.render("user/login", {
                    message: "Please verify your email first"
                })
            }

            const isMatch = await comparePassword(password, user.password)

            if (!isMatch) {
                return res.render("user/login", {
                    message: "Invalid credentials"
                })
            }

            const token = jwt.sign({
                _id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            },
                process.env.JWT_ACCESS_TOKEN_SECRET_KEY,
                { expiresIn: "2h" }
            )

            res.cookie("token", token)

            if (user.role === "admin") {
                return res.redirect("/admin/dashboard")
            }

            res.redirect("/dashboard")

        } catch (error) {

            console.log(error)

        }

    }


    /* =========================
       LOGOUT
    ========================= */

    async logout(req, res) {

        res.clearCookie("token")

        res.redirect("/login")

    }

}

module.exports = new userController()