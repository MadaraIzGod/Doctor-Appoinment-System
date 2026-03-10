const User = require("../model/UserModel")
const Doctor = require("../model/doctorModel")
const Appointment = require("../model/appointmentModel")

class AdminController {

    // Render Admin Dashboard
    async dashboard(req, res) {

        try {

            const totalUsers = await User.countDocuments({ role: "user" })

            const totalDoctors = await Doctor.countDocuments()

            const totalAppointments = await Appointment.countDocuments()

            res.render("admin/dashboard", {
                totalUsers,
                totalDoctors,
                totalAppointments
            })

        } catch (error) {

            console.log(error)

        }

    }

}

module.exports = new AdminController()