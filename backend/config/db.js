
const mysql = require('mysql2')
require('dotenv').config()

// Check whether Railway database variables are available
console.log('Database configuration check:', {
  host: process.env.DB_HOST ? 'PRESENT' : 'MISSING',
  port: process.env.DB_PORT ? 'PRESENT' : 'MISSING',
  user: process.env.DB_USER ? 'PRESENT' : 'MISSING',
  password: process.env.DB_PASSWORD ? 'PRESENT' : 'MISSING',
  database: process.env.DB_NAME ? 'PRESENT' : 'MISSING'
})

// Create MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

// Convert pool to promise-based connection
const db = pool.promise()

module.exports = db
