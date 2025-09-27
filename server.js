// server.js
const express = require("express");
const bodyParser = require("body-parser");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Tamil@22",   // ⚠️ change if your MySQL password is different
  database: "mattress_db"
});

db.connect(err => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL");
  }
});

// ✅ POST route → save enquiry
app.post("/enquiry", (req, res) => {
  const { name, email, phone, mattress, message } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).send("Missing required fields");
  }

  const sql = "INSERT INTO enquiries (name, email, phone, mattress, message) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [name, email, phone, mattress, message], (err, result) => {
    if (err) {
      console.error("❌ Insert Error:", err);
      res.status(500).send("Database error");
    } else {
      res.send("Enquiry saved successfully!");
    }
  });
});

// ✅ GET route → fetch all enquiries (for admin view)
app.get("/enquiries", (req, res) => {
  const sql = "SELECT * FROM enquiries ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("❌ Fetch Error:", err);
      res.status(500).send("Database error");
    } else {
      res.json(results);
    }
  });
});

// ✅ Start server
app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
});
