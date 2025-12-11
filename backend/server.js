const express = require("express");
const mysql = require("mysql2");

const app = express();

// MySQL connection pool
const pool = mysql.createPool({
  host: "database",
  user: "root",
  password: "root",
  database: "appdb",
  ssl: false,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Health check
app.get("/health", (req, res) => {
  res.send("Backend is running!");
});

// Users endpoint
app.get("/users", (req, res) => {
  pool.query("SELECT * FROM users", (err, results) => {
    if (err) res.status(500).json({ error: err.message });
    else res.json(results);
  });
});

// Default endpoint
app.get("/", (req, res) => {
  res.json({ message: "Hello from Backend API!" });
});

app.listen(5000, () => console.log("Backend running on port 5000"));

