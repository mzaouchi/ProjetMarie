const express = require('express')
const ConnectDB = require('./Config/ConnnectDB')
const userRouter = require('./Routes/User')
const serviceRouter = require('./Routes/Service')

const app = express()

require('dotenv').config()

ConnectDB()

app.use(express.json())

app.use('/user',userRouter)
app.use('/service', serviceRouter)



app.listen(process.env.port, console.log(`Server is running on the port ${process.env.port}`) )