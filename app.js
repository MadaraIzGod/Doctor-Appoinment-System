require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const userRoutes = require('./app/router/userRoutes');
const adminRoutes = require('./app/router/adminRoutes');
const appointmentRoutes = require('./app/router/appointmentRoutes');
const doctorRoutes = require('./app/router/doctorRoutes');
const cookieParser = require("cookie-parser")



const app = express();

// Set up EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse request body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const dbconnect = require('./app/config/dbConfig');
dbconnect();
app.use(cookieParser())

// Routes
app.use('/', userRoutes);
app.use('/', adminRoutes);
app.use('/', appointmentRoutes);
app.use('/', doctorRoutes);

// Start the server
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
