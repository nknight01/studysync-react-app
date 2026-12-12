import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../api";

export default function ItemDetails({ token, onLogout }) {
    const { id } = useParams();

    const [assignment, setAssignment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Retrieve assignment details from the backend
    useEffect(() => {
        async function loadAssignment() {
            try {
                const data = await apiRequest(
                    `/api/assignments/${id}`,
                    "GET",
                    null,
                    token
                );

                setAssignment(data);

            } catch (error) {
                setError(error.message);

                if (error.status === 401) {
                    onLogout();
                }
            } finally {
                setLoading(false);
            }
        }

        loadAssignment();
    }, [id, token, onLogout]);

    // Display loading message
    if (loading) {
        return <p role="status">Loading assignment...</p>;
    }

    // Display error message
    if (error || !assignment) {
        return (
            <main className="details-page">
                <p className="error-message" role="alert">
                    {error || "Assignment not found."}
                </p>

                <Link to="/items">Return to Dashboard</Link>
            </main>
        );
    }

    return (
        <main className="details-page">
            <div className="details-card">
                <h1>{assignment.title}</h1>

                <p>
                    <strong>Course:</strong> {assignment.course}
                </p>

                <p>
                    <strong>Due Date:</strong>{" "}
                    {String(assignment.due_date).slice(0, 10)}
                </p>

                <p>
                    <strong>Status:</strong>{" "}
                    {assignment.completed ? "Completed" : "Pending"}
                </p>

                <h2>Description</h2>

                <p>
                    {assignment.description || "No description provided."}
                </p>

                <div className="form-actions">
                    <Link
                        to={`/items/${assignment.id}/edit`}
                        className="primary-button"
                    >
                        Edit Assignment
                    </Link>

                    <Link to="/items">
                        Return to Dashboard
                    </Link>
                </div>
            </div>
        </main>
    );
}