const express = require('express')
const cors = require('cors')
require('dotenv').config()
const dbConnection = require('./utils/dbConnection')
const errorHandler = require('./middleware/errorHandler')
const todoRoutes = require('./routes/todoRoutes')
const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:false}))

app.use('/todo' , todoRoutes)

app.use(errorHandler)
dbConnection()

app.listen(process.env.PORT , ()=>console.log(`server is running on port: ${process.env.PORT}`))