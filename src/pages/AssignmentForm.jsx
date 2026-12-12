import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api";

export default function AssignmentForm({ token, onLogout }) {
    const navigate = useNavigate();
    const { id } = useParams();

    const isEditing = Boolean(id);

    const [title, setTitle] = useState("");
    const [course, setCourse] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [completed, setCompleted] = useState(false);

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(isEditing);
    const [saving, setSaving] = useState(false);
    const [loadFailed, setLoadFailed] = useState(false);

    // Load existing assignment when editing
    useEffect(() => {
        if (!isEditing) return;

        async function loadAssignment() {
            try {
                const assignment = await apiRequest(
                    `/api/assignments/${id}`,
                    "GET",
                    null,
                    token
                );

                setTitle(assignment.title);
                setCourse(assignment.course);
                setDescription(assignment.description || "");
                setDueDate(
                    String(assignment.due_date).slice(0, 10)
                );
                setCompleted(assignment.completed);

            } catch (error) {
                setError(error.message);
                setLoadFailed(true);

                if (error.status === 401) {
                    onLogout();
                }
            } finally {
                setLoading(false);
            }
        }

        loadAssignment();
    }, [id, isEditing, token, onLogout]);

    // Save a new or existing assignment
    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (!title.trim() || !course.trim() || !dueDate) {
            setError("Title, course, and due date are required.");
            return;
        }

        const date = new Date(dueDate);

        if (
            isNaN(date.getTime()) ||
            date.toISOString().slice(0, 10) !== dueDate
        ) {
            setError("Please enter a valid due date.");
            return;
        }

        setSaving(true);

        const assignment = {
            title: title.trim(),
            course: course.trim(),
            description: description.trim(),
            dueDate
        };

        try {
            if (isEditing) {
                await apiRequest(
                    `/api/assignments/${id}`,
                    "PATCH",
                    { ...assignment, completed },
                    token
                );
            } else {
                await apiRequest(
                    "/api/assignments",
                    "POST",
                    assignment,
                    token
                );
            }

            // Return to the assignment dashboard
            navigate("/items");

        } catch (error) {
            setError(error.message);

            if (error.status === 401) {
                onLogout();
            }
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return <p role="status">Loading assignment...</p>;
    }

    if (loadFailed) {
        return (
            <main className="form-page">
                <p className="error-message" role="alert">
                    {error}
                </p>

                <Link to="/items">Return to Dashboard</Link>
            </main>
        );
    }

    return (
        <main className="form-page">
            <div className="form-card">
                <h1>
                    {isEditing
                        ? "Edit Assignment"
                        : "Create Assignment"}
                </h1>

                <p>
                    Organize your coursework and stay on track.
                </p>

                {error && (
                    <p className="error-message" role="alert">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <label htmlFor="title">
                        Assignment Title
                    </label>

                    <input
                        id="title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter assignment title"
                        maxLength={255}
                        required
                    />

                    <label htmlFor="course">Course</label>

                    <input
                        id="course"
                        type="text"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        placeholder="Enter course name"
                        maxLength={100}
                        required
                    />

                    <label htmlFor="description">
                        Description (Optional)
                    </label>

                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) =>
                            setDescription(e.target.value)
                        }
                        placeholder="Enter assignment details"
                        rows={5}
                    />

                    <label htmlFor="dueDate">Due Date</label>

                    <input
                        id="dueDate"
                        type="date"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        required
                    />

                    {isEditing && (
                        <label className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={completed}
                                onChange={(e) =>
                                    setCompleted(e.target.checked)
                                }
                            />
                            Assignment completed
                        </label>
                    )}

                    <div className="form-actions">
                        <button type="submit" disabled={saving}>
                            {saving
                                ? "Saving..."
                                : isEditing
                                    ? "Save Changes"
                                    : "Create Assignment"}
                        </button>

                        <Link to="/items">Cancel</Link>
                    </div>
                </form>
            </div>
        </main>
    );
}