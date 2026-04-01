const express = require('express')
const cookieParser = require('cookie-parser')
const authRouter = require('./routes/auth.route')

// Initializing app
const app = express()

// Middlewares
app.use(express.json())
app.use(cookieParser())

// Routes
app.use("/api/auth", authRouter)

module.exports = app;