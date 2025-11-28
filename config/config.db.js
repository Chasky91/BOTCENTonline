import mysql from 'mysql2/promise'
import 'dotenv/config'

//creamos la conexions
const pool = mysql.createPool({
    host: process.env.DB_HOST ,
    user: process.env.DB_USER,
    port: process.env.DB_PORT ,
    password: process.env.DB_PASSWORD ,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
})

//console.log(connection)

export default pool