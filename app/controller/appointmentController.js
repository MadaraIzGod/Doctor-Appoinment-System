const Appointment = require("../model/appointmentModel")

class AppointmentController {


    /* =========================
       USER PAGES
    ========================= */


    // My Appointments Page
    async renderMyAppointments(req, res) {

        try {

            const appointments = await Appointment.find({
                userId: req.user._id
            })
            .populate("doctorId")

            res.render("appointment/myAppointments", {
                appointments,
                user: req.user
            })

        } catch (error) {

            console.log(error)

        }

    }



    /* =========================
       ADMIN PAGES
    ========================= */


    // Admin View All Appointments
    async renderAllAppointments(req, res) {

        try {

            const appointments = await Appointment.find()
                .populate("doctorId")
                .populate("userId")

            res.render("admin/appointments", {
                appointments
            })

        } catch (error) {

            console.log(error)

        }

    }



    /* =========================
       BOOK APPOINTMENT
    ========================= */


    async bookAppointment(req, res) {

        try {

            const { doctorId, date, time } = req.body

            const existing = await Appointment.findOne({
                doctorId,
                date,
                time,
                status: "booked"
            })

            if (existing) {

                return res.redirect("/doctors")

            }

            await Appointment.create({

                userId: req.user._id,
                doctorId,
                date,
                time,
                status: "booked"

            })

            res.redirect("/my-appointments")

        } catch (error) {

            console.log(error)

        }

    }



    /* =========================
       CANCEL APPOINTMENT
    ========================= */


    async cancelAppointment(req, res) {

        try {

            const id = req.params.id

            await Appointment.findByIdAndUpdate(id, {
                status: "cancelled"
            })

            res.redirect("/my-appointments")

        } catch (error) {

            console.log(error)

        }

    }


}

module.exports = new AppointmentController()