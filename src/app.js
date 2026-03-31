const express = require('express')
const cookieParser = require('cookie-parser')
const authRouter = require('./routes/auth.route')
const accountRouter = require('./routes/account.route')

// Initializing app
const app = express()

// Middlewares
app.use(express.json())
app.use(cookieParser())

// Routes
app.use("/api/auth", authRouter)
app.use("/api/account", accountRouter);

module.exports = app;