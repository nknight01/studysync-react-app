import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { apiRequest } from "../api";

export default function Login({ onLogin }) {
    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle student login
    async function handleLogin(event) {
        event.preventDefault();
        setError("");

        if (!email.trim() || !password) {
            setError("Please enter your email and password.");
            return;
        }

        setLoading(true);

        try {
            const data = await apiRequest(
                "/api/auth/login",
                "POST",
                {
                    email,
                    password
                }
            );

            // Update authentication state
            onLogin(data.token, data.user);

            // Redirect to the student dashboard
            navigate("/items");

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="auth-page">
            <div className="auth-card">
                <h1>Welcome Back</h1>

                <p>Log in to manage your StudySync assignments.</p>

                {location.state?.message && (
                    <p className="success-message" role="status">
                        {location.state.message}
                    </p>
                )}

                {error && (
                    <p className="error-message" role="alert">
                        {error}
                    </p>
                )}

                <form onSubmit={handleLogin}>
                    <label htmlFor="email">Email Address</label>

                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Password</label>

                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Log In"}
                    </button>
                </form>

                <p>
                    Don't have an account?{" "}
                    <Link to="/register">Create an account</Link>
                </p>
            </div>
        </main>
    );
}