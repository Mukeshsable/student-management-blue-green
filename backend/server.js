const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const dbConfig = {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "studentuser",
    password: process.env.DB_PASSWORD || "studentpassword",
    database: process.env.DB_NAME || "studentdb",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,

    // MySQL 8 authentication compatibility
    allowPublicKeyRetrieval: true
};

let db;

// Connect to MySQL
async function connectDB() {
    db = await mysql.createPool(dbConfig);
    await db.query("SELECT 1");
    console.log("MySQL connected successfully");
}

// Health check API
app.get("/health", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.status(200).json({
            status: "OK",
            message: "Backend and MySQL are running"
        });
    } catch (error) {
        res.status(503).json({
            status: "ERROR",
            message: "Database connection failed"
        });
    }
});

// Get all students
app.get("/api/students", async (req, res) => {
    try {
        const [students] = await db.query(
            "SELECT * FROM students ORDER BY id DESC"
        );

        res.json(students);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch students" });
    }
});

// Add new student
app.post("/api/students", async (req, res) => {
    try {
        const { name, email, course } = req.body;

        if (!name || !email || !course) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const [result] = await db.query(
            "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
            [name.trim(), email.trim(), course.trim()]
        );

        res.status(201).json({
            message: "Student added successfully",
            id: result.insertId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to add student" });
    }
});

// Delete student
app.delete("/api/students/:id", async (req, res) => {
    try {
        const [result] = await db.query(
            "DELETE FROM students WHERE id = ?",
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({ message: "Student deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to delete student" });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

if (require.main === module) {
    connectDB()
        .then(() => {
            app.listen(PORT, "0.0.0.0", () => {
                console.log(`Server running on port ${PORT}`);
            });
        })
        .catch(error => {
            console.error("Database connection failed:", error.message);
            process.exit(1);
        });
}

module.exports = { app, connectDB };
