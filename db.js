const mysql = require('mysql2/promise');

// Connection pool to MySQL with automatic retry on startup
// Uses Railway environment variables in production, and local MySQL (no password) on your laptop
async function connectDB(maxRetries = 5, delayMs = 3000) {
  const host = process.env.MYSQLHOST || 'localhost';
  const port = process.env.MYSQLPORT ? Number(process.env.MYSQLPORT) : 3306;
  const user = process.env.MYSQLUSER || 'root';
  const password = process.env.MYSQLPASSWORD || ''; // no password for local MySQL
  const database = process.env.MYSQLDATABASE || 'scholarship_finder';

  console.log('DB target:', host, port, database);

  if (process.env.RAILWAY_ENVIRONMENT && !process.env.MYSQLHOST) {
    throw new Error('MYSQLHOST is missing in Railway environment variables.');
  }

  const pool = mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000
  });

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const conn = await pool.getConnection();
      await conn.ping();
      conn.release();
      console.log('Connected to MySQL database pool!');
      return pool;
    } catch (err) {
      console.error(`DB connection attempt ${attempt}/${maxRetries} failed:`, err.code || err.message);
      if (attempt === maxRetries) throw err;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

module.exports = connectDB;
