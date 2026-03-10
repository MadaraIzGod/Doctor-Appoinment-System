const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const hsahePassword = (password) => {
    try {
        const salt = 10;
        const hashedPassword = bcrypt.hashSync(password, salt);
        return hashedPassword;
    } catch (err) {
        console.log(err);
    }
}

const comparePassword = (password, hashedPassword) => {
    return bcrypt.compare(password, hashedPassword);
}

const AuthCheck = (req, res, next) => {

    try {

        const token = req.cookies.token

        if (!token) {
            return res.redirect("/login")
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_TOKEN_SECRET_KEY
        )

        req.user = decoded

        next()

    } catch (error) {

        return res.redirect("/login")

    }

}

module.exports = { hsahePassword, comparePassword, AuthCheck }