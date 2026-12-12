const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const pool = require("./db");
const assignmentRoutes = require("./assignments");

const app = express();
const PORT = process.env.PORT || 3000;

// Allow local development and the deployed frontend.
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(
    cors({
        origin: allowedOrigins
    })
);

app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the StudySync API!"
    });
});

// Register a new student account
app.post("/api/auth/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                error: "All fields are required."
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
            return res.status(400).json({
                error: "Please enter a valid email address."
            });
        }

        if (name.trim().length > 100 || cleanEmail.length > 255) {
            return res.status(400).json({
                error: "Name or email is too long."
            });
        }

        if (password.length < 8 || Buffer.byteLength(password) > 72) {
            return res.status(400).json({
                error: "Password must be at least 8 characters and no more than 72 bytes."
            });
        }

        // Securely hash the password
        const passwordHash = await bcrypt.hash(password, 10);

        // Save the new account to the database
        const result = await pool.query(
            `INSERT INTO users (name, email, password_hash)
             VALUES ($1, $2, $3)
             RETURNING id, name, email`,
            [name.trim(), cleanEmail, passwordHash]
        );

        res.status(201).json({
            message: "Account created successfully!",
            user: result.rows[0]
        });

    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                error: "An account with this email already exists."
            });
        }

        console.error("Registration failed:", error.code);

        res.status(500).json({
            error: "Unable to create account."
        });
    }
});

// Log into an existing account
app.post("/api/auth/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                error: "Email and password are required."
            });
        }

        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email.trim().toLowerCase()]
        );

        const user = result.rows[0];

        if (!user || Buffer.byteLength(password) > 72) {
            return res.status(401).json({
                error: "Invalid email or password."
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                error: "Invalid email or password."
            });
        }

        // Generate an authentication token
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h", algorithm: "HS256" }
        );

        res.json({
            message: "Login successful!",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login failed:", error.code);

        res.status(500).json({
            error: "Unable to log in."
        });
    }
});

// Verify authentication tokens
function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: "Authentication required."
        });
    }

    const token = authHeader.split(" ")[1];

    try {
        req.user = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        next();

    } catch (error) {
        return res.status(401).json({
            error: "Invalid or expired token."
        });
    }
}

// Retrieve the logged-in user's information
app.get("/api/auth/me", authenticateToken, async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT id, name, email FROM users WHERE id = $1",
            [req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "User not found."
            });
        }

        res.json({
            user: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            error: "Unable to retrieve user information."
        });
    }
});

// Logout
app.post("/api/auth/logout", authenticateToken, (req, res) => {
    res.json({
        message: "Logged out successfully."
    });
});

// Protected assignment routes
app.use("/api/assignments", authenticateToken, assignmentRoutes);

// Handle invalid API routes
app.use((req, res) => {
    res.status(404).json({
        error: "Route not found."
    });
});

// Handle unexpected errors
app.use((error, req, res, next) => {
    res.status(error.status === 400 ? 400 : 500).json({
        error: error.status === 400
            ? "Invalid request."
            : "Something went wrong."
    });
});

// Start the backend server
app.listen(PORT, () => {
    console.log(`StudySync backend running at http://localhost:${PORT}`);
});