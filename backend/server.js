
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174']
}));
app.use(express.json());

// Demo user (password is hashed)
const demoUser = {
    id: 1,
    name: 'StudySync Student',
    email: process.env.DEMO_EMAIL,
    passwordHash: bcrypt.hashSync(process.env.DEMO_PASSWORD, 10),
    role: 'student'
};

// Welcome route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the StudySync API!'
    });
});

// Login route
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                error: 'Email and password are required.'
            });
        }

        if (email !== demoUser.email) {
            return res.status(401).json({
                error: 'Invalid email or password.'
            });
        }

        const passwordMatches = await bcrypt.compare(
            password,
            demoUser.passwordHash
        );

        if (!passwordMatches) {
            return res.status(401).json({
                error: 'Invalid email or password.'
            });
        }

        const token = jwt.sign(
            {
                id: demoUser.id,
                email: demoUser.email,
                role: demoUser.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            message: 'Login successful!',
            token,
            user: {
                id: demoUser.id,
                name: demoUser.name,
                email: demoUser.email,
                role: demoUser.role
            }
        });

    } catch (error) {
        res.status(500).json({
            error: 'Login failed.'
        });
    }
});

// Authentication middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            error: 'Authentication required.'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        req.user = jwt.verify(token, process.env.JWT_SECRET);
        next();
    } catch (error) {
        return res.status(401).json({
            error: 'Invalid or expired token.'
        });
    }
}

// Protected route: logged-in users only
app.get('/api/me', authenticateToken, (req, res) => {
    res.json({
        message: 'You accessed protected StudySync information!',
        user: req.user
    });
});

// Admin-only route: demonstrates 403 Forbidden
app.get('/api/admin', authenticateToken, (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({
            error: 'Forbidden: Admin access required.'
        });
    }

    res.json({
        message: 'Welcome to the admin area!'
    });
});

// Logout route
app.post('/api/logout', (req, res) => {
    res.json({
        message: 'Logged out successfully. Please discard your token.'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`StudySync backend running at http://localhost:${PORT}`);
});
