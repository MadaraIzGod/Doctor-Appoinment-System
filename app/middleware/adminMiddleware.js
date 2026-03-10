const adminMiddleware = (req, res, next) => {

    if (req.user.role !== "admin") {
        return res.redirect("/dashboard")
    }

    next()

}

module.exports = adminMiddleware