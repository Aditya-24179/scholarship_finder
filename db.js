const mysql = require('mysql2/promise');

// Simple single connection to MySQL (no pool)
// Uses Railway environment variables in production, and local MySQL (no password) on your laptop
async function connectDB() {
  console.log(
    'DB target:',
    process.env.MYSQLHOST,
    process.env.MYSQLPORT,
    process.env.MYSQLDATABASE
  );

  const db = await mysql.createConnection({
    host: process.env.MYSQLHOST || 'localhost',
    port: process.env.MYSQLPORT ? Number(process.env.MYSQLPORT) : 3306,
    user: process.env.MYSQLUSER || 'root',
    password: process.env.MYSQLPASSWORD || '', // no password for local MySQL
    database: process.env.MYSQLDATABASE || 'scholarship_finder',
    allowPublicKeyRetrieval: true
  });

  console.log('Connected to MySQL database!');
  return db;
}

module.exports = connectDB;
