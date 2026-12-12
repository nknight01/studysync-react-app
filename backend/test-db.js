const pool = require("./db");

// Test the database connection
async function testConnection() {
    try {
        await pool.query("SELECT NOW()");
        console.log("Successfully connected to StudySync database!");
    } catch (error) {
        console.error("Database connection failed:", error.message);
    } finally {
        await pool.end();
    }
}

testConnection();