const Doctor = require("../model/doctorModel")

class DoctorController {

    /* =========================
       RENDER PAGES
    ========================= */

    // User: List all doctors
    async renderDoctors(req, res) {
        try {

            const doctors = await Doctor.find()

            res.render("doctor/doctors", {
                doctors,
                user: req.user
            })

        } catch (error) {
            console.log(error)
        }
    }


    // User: Single doctor page
    async renderSingleDoctor(req, res) {

        try {

            const doctor = await Doctor.findById(req.params.id)

            res.render("doctor/singleDoctor", {
                doctor
            })

        } catch (error) {

            console.log(error)

        }

    }


    // Admin: Doctor list page
    async adminDoctors(req, res) {

        try {

            const doctors = await Doctor.find()

            res.render("admin/doctors", {
                doctors
            })

        } catch (error) {

            console.log(error)

        }

    }


    // Admin: Add doctor page
    async addDoctorPage(req, res) {

        res.render("admin/addDoctor")

    }


    // Admin: Edit doctor page
    async editDoctorPage(req, res) {

        try {

            const doctor = await Doctor.findById(req.params.id)

            res.render("admin/editDoctor", {
                doctor
            })

        } catch (error) {

            console.log(error)

        }

    }


    /* =========================
       CRUD LOGIC
    ========================= */


    // Create Doctor
    async createDoctor(req, res) {

        try {

            const { name, specialization, fees, availableSlots } = req.body

            await Doctor.create({
                name,
                specialization,
                fees,
                availableSlots
            })

            res.redirect("/admin/doctors")

        } catch (error) {

            console.log(error)

        }

    }


    // Update Doctor
    async updateDoctor(req, res) {

        try {

            const { name, specialization, fees, availableSlots } = req.body

            await Doctor.findByIdAndUpdate(req.params.id, {
                name,
                specialization,
                fees,
                availableSlots
            })

            res.redirect("/admin/doctors")

        } catch (error) {

            console.log(error)

        }

    }


    // Delete Doctor
    async deleteDoctor(req, res) {

        try {

            await Doctor.findByIdAndDelete(req.params.id)

            res.redirect("/admin/doctors")

        } catch (error) {

            console.log(error)

        }

    }


    /* =========================
       API METHODS (Optional)
    ========================= */


    async getDoctors(req, res) {

        try {

            const doctors = await Doctor.find()

            res.json(doctors)

        } catch (error) {

            res.status(500).json({ message: error.message })

        }

    }


    async getSingleDoctor(req, res) {

        try {

            const doctor = await Doctor.findById(req.params.id)

            res.json(doctor)

        } catch (error) {

            res.status(500).json({ message: error.message })

        }

    }

}

module.exports = new DoctorController()