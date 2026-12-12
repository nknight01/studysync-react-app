import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api";

export default function Items({ token, user, onLogout }) {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState("all");

    // Retrieve assignments from the database
    useEffect(() => {
        async function loadAssignments() {
            try {
                const data = await apiRequest(
                    "/api/assignments",
                    "GET",
                    null,
                    token
                );

                setAssignments(data);

            } catch (error) {
                setError(error.message);

                if (error.status === 401) {
                    onLogout();
                }
            } finally {
                setLoading(false);
            }
        }

        loadAssignments();
    }, [token, onLogout]);

    // Change assignment completion status
    async function toggleCompleted(assignment) {
        setError("");

        try {
            const updated = await apiRequest(
                `/api/assignments/${assignment.id}`,
                "PATCH",
                { completed: !assignment.completed },
                token
            );

            setAssignments((previous) =>
                previous.map((item) =>
                    item.id === updated.id ? updated : item
                )
            );

        } catch (error) {
            setError(error.message);

            if (error.status === 401) {
                onLogout();
            }
        }
    }

    // Delete an assignment
    async function deleteAssignment(id) {
        if (!window.confirm("Are you sure you want to delete this assignment?")) {
            return;
        }

        setError("");

        try {
            await apiRequest(
                `/api/assignments/${id}`,
                "DELETE",
                null,
                token
            );

            setAssignments((previous) =>
                previous.filter((item) => item.id !== id)
            );

        } catch (error) {
            setError(error.message);

            if (error.status === 401) {
                onLogout();
            }
        }
    }

    // Calculate assignment statistics
    const total = assignments.length;

    const completed = assignments.filter(
        (item) => item.completed
    ).length;

    const pending = total - completed;

    const progress = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    // Filter assignments
    const filteredAssignments = assignments.filter((item) => {
        if (filter === "completed") return item.completed;
        if (filter === "pending") return !item.completed;
        return true;
    });

    return (
        <main className="dashboard">
            <div className="dashboard-header">
                <div>
                    <h1>Assignment Dashboard</h1>
                    <p>Welcome, {user?.name || "Student"}!</p>
                </div>

                <Link to="/items/new" className="primary-button">
                    + New Assignment
                </Link>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <h2>{total}</h2>
                    <p>Total Assignments</p>
                </div>

                <div className="stat-card">
                    <h2>{pending}</h2>
                    <p>Pending</p>
                </div>

                <div className="stat-card">
                    <h2>{completed}</h2>
                    <p>Completed</p>
                </div>

                <div className="stat-card">
                    <h2>{progress}%</h2>
                    <p>Overall Progress</p>
                </div>
            </div>

            <div className="progress-section">
                <label htmlFor="assignmentProgress">
                    Assignment Progress
                </label>

                <progress
                    id="assignmentProgress"
                    value={progress}
                    max="100"
                />

                <p>{completed} of {total} assignments completed</p>
            </div>

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            <div className="assignment-filters">
                <label htmlFor="filter">Filter assignments: </label>

                <select
                    id="filter"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="all">All Assignments</option>
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            {loading ? (
                <p role="status">Loading assignments...</p>
            ) : filteredAssignments.length === 0 ? (
                <div className="empty-state">
                    <h2>No assignments to display</h2>
                    <p>Create an assignment or change your filter.</p>

                    <Link to="/items/new">
                        Create an Assignment
                    </Link>
                </div>
            ) : (
                <div className="assignment-grid">
                    {filteredAssignments.map((assignment) => (
                        <article
                            key={assignment.id}
                            className={`assignment-card ${
                                assignment.completed ? "completed" : ""
                            }`}
                        >
                            <h2>{assignment.title}</h2>

                            <p>
                                <strong>Course:</strong> {assignment.course}
                            </p>

                            <p>
                                <strong>Due:</strong>{" "}
                                {String(assignment.due_date).slice(0, 10)}
                            </p>

                            <p>
                                {assignment.description || "No description"}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                {assignment.completed
                                    ? "Completed"
                                    : "Pending"}
                            </p>

                            <div className="assignment-actions">
                                <button
                                    onClick={() =>
                                        toggleCompleted(assignment)
                                    }
                                >
                                    {assignment.completed
                                        ? "Mark Incomplete"
                                        : "Mark Complete"}
                                </button>

                                <Link to={`/items/${assignment.id}`}>
                                    View
                                </Link>

                                <Link to={`/items/${assignment.id}/edit`}>
                                    Edit
                                </Link>

                                <button
                                    className="delete-button"
                                    onClick={() =>
                                        deleteAssignment(assignment.id)
                                    }
                                >
                                    Delete
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}