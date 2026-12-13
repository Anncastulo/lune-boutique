const mysql = require("mysql2");

const conexion = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT),

  ssl: {
    minVersion: "TLSv1.2"
  },

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

conexion.getConnection((error, connection) => {
  if (error) {
    console.error("Error al conectar con TiDB:", error.message);
    return;
  }

  console.log("Conexión a TiDB Cloud establecida correctamente");
  connection.release();
});

module.exports = conexion;