const express = require("express");
const pool = require("./db");


const router = express.Router();

// Validate assignment information
function validateAssignment(title, course, description, dueDate) {
    if (
        typeof title !== "string" ||
        typeof course !== "string" ||
        !title.trim() ||
        !course.trim() ||
        !dueDate
    ) {
        return "Title, course, and due date are required.";
    }

    if (title.trim().length > 255 || course.trim().length > 100) {
        return "Title or course name is too long.";
    }

    if (description != null && typeof description !== "string") {
        return "Description must be text.";
    }

    if (
        typeof dueDate !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(dueDate)
    ) {
        return "Please enter a valid due date.";
    }

    const date = new Date(dueDate);

    if (
        isNaN(date.getTime()) ||
        date.toISOString().slice(0, 10) !== dueDate ||
        dueDate.startsWith("0000")
    ) {
        return "Please enter a valid due date.";
    }

    return null;
}

// Retrieve all assignments for the logged-in student
router.get("/", async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT * FROM assignments
             WHERE user_id = $1
             ORDER BY due_date ASC, id ASC`,
            [req.user.id]
        );

        res.json(result.rows);

    } catch (error) {
        res.status(500).json({
            error: "Unable to retrieve assignments."
        });
    }
});

// Retrieve a single assignment
router.get("/:id", async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT * FROM assignments
             WHERE id = $1 AND user_id = $2`,
            [req.params.id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "Assignment not found."
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).json({
            error: "Unable to retrieve assignment."
        });
    }
});

// Create a new assignment
router.post("/", async (req, res) => {
    try {
        const { title, course, description, dueDate } = req.body;

        const validationError = validateAssignment(
            title, course, description, dueDate
        );

        if (validationError) {
            return res.status(400).json({
                error: validationError
            });
        }

        const result = await pool.query(
            `INSERT INTO assignments
             (user_id, title, course, description, due_date)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
            [
                req.user.id,
                title.trim(),
                course.trim(),
                description || "",
                dueDate
            ]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        res.status(500).json({
            error: "Unable to create assignment."
        });
    }
});

// Update an assignment or its completion status
router.patch("/:id", async (req, res) => {
    try {
        const existing = await pool.query(
            `SELECT * FROM assignments
             WHERE id = $1 AND user_id = $2`,
            [req.params.id, req.user.id]
        );

        if (existing.rows.length === 0) {
            return res.status(404).json({
                error: "Assignment not found."
            });
        }

        const assignment = existing.rows[0];

        const title = req.body.title ?? assignment.title;
        const course = req.body.course ?? assignment.course;
        const description = req.body.description ?? assignment.description;
        const dueDate = req.body.dueDate ??
            new Date(assignment.due_date).toISOString().slice(0, 10);
        const completed = req.body.completed ?? assignment.completed;

        const validationError = validateAssignment(
            title, course, description, dueDate
        );

        if (validationError) {
            return res.status(400).json({
                error: validationError
            });
        }

        if (typeof completed !== "boolean") {
            return res.status(400).json({
                error: "Completion status must be true or false."
            });
        }

        const result = await pool.query(
            `UPDATE assignments
             SET title = $1,
                 course = $2,
                 description = $3,
                 due_date = $4,
                 completed = $5
             WHERE id = $6 AND user_id = $7
             RETURNING *`,
            [
                title.trim(),
                course.trim(),
                description || "",
                dueDate,
                completed,
                req.params.id,
                req.user.id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "Assignment not found."
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).json({
            error: "Unable to update assignment."
        });
    }
});

// Delete an assignment
router.delete("/:id", async (req, res) => {
    try {
        const result = await pool.query(
            `DELETE FROM assignments
             WHERE id = $1 AND user_id = $2
             RETURNING id`,
            [req.params.id, req.user.id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: "Assignment not found."
            });
        }

        res.json({
            message: "Assignment deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            error: "Unable to delete assignment."
        });
    }
});

module.exports = router;