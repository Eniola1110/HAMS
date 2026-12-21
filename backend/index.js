const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/authRoutes')
const studentRoutes = require('./routes/studentRoutes')
const adminRoutes = require('./routes/adminRoutes')

const app = express()

const db = require('./config/db')

const db = require('./config/db')

db.query('SELECT 1')
  .then(() => {
    console.log('MySQL database connected successfully')
  })
  .catch((err) => {
    console.error('MySQL connection error details:', err)
  })

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'HAMS Backend is running successfully'
  })
})

// app.use((req, res, next) => {
  // console.log(`Incoming request: ${req.method} ${req.url}`)
  // next()
// }) 

app.use('/api/auth', authRoutes)
app.use('/api/student', studentRoutes)
app.use('/api/admin', adminRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
