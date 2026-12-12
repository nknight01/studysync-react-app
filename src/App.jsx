import { useState, useCallback } from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Link,
    Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Items from "./pages/Items";
import ItemDetails from "./pages/ItemDetails";
import AssignmentForm from "./pages/AssignmentForm";
import { apiRequest } from "./api";

import "./App.css";

// Prevent unauthorized access to protected pages
function ProtectedRoute({ token, children }) {
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default function App() {
    const [token, setToken] = useState(
        () => sessionStorage.getItem("studysync_token")
    );

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(
                sessionStorage.getItem("studysync_user")
            );
        } catch {
            return null;
        }
    });

    // Save authentication information
    function handleLogin(newToken, newUser) {
        setToken(newToken);
        setUser(newUser);

        sessionStorage.setItem(
            "studysync_token",
            newToken
        );

        sessionStorage.setItem(
            "studysync_user",
            JSON.stringify(newUser)
        );
    }

    // Clear authentication information
    const handleLogout = useCallback(() => {
        setToken(null);
        setUser(null);

        sessionStorage.removeItem("studysync_token");
        sessionStorage.removeItem("studysync_user");
    }, []);

    // Send logout request to backend
    async function logout() {
        try {
            await apiRequest(
                "/api/auth/logout",
                "POST",
                null,
                token
            );
        } catch (error) {
            console.error("Logout request failed.");
        } finally {
            handleLogout();
        }
    }

    return (
        <BrowserRouter>
            <div className="app-container">

                <header className="site-header">
                    <Link to="/" className="site-logo">
                        StudySync
                    </Link>

                    <nav className="site-nav">
                        <Link to="/">Home</Link>

                        {token ? (
                            <>
                                <Link to="/items">
                                    Dashboard
                                </Link>

                                <span className="nav-user">
                                    {user?.name}
                                </span>

                                <button onClick={logout}>
                                    Log Out
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login">
                                    Log In
                                </Link>

                                <Link to="/register">
                                    Register
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                <Routes>
                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/register"
                        element={
                            token
                                ? <Navigate to="/items" replace />
                                : <Register />
                        }
                    />

                    <Route
                        path="/login"
                        element={
                            token
                                ? <Navigate to="/items" replace />
                                : <Login onLogin={handleLogin} />
                        }
                    />

                    <Route
                        path="/dashboard"
                        element={<Navigate to="/items" replace />}
                    />

                    <Route
                        path="/items"
                        element={
                            <ProtectedRoute token={token}>
                                <Items
                                    token={token}
                                    user={user}
                                    onLogout={handleLogout}
                                />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/items/new"
                        element={
                            <ProtectedRoute token={token}>
                                <AssignmentForm
                                    key="new"
                                    token={token}
                                    onLogout={handleLogout}
                                />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/items/:id"
                        element={
                            <ProtectedRoute token={token}>
                                <ItemDetails
                                    token={token}
                                    onLogout={handleLogout}
                                />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/items/:id/edit"
                        element={
                            <ProtectedRoute token={token}>
                                <AssignmentForm
                                    key="edit"
                                    token={token}
                                    onLogout={handleLogout}
                                />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="*"
                        element={
                            <main className="not-found">
                                <h1>404 - Page Not Found</h1>
                                <p>
                                    The page you are looking for
                                    does not exist.
                                </p>

                                <Link to="/">
                                    Return Home
                                </Link>
                            </main>
                        }
                    />
                </Routes>

                <footer className="site-footer">
                    <p>
                        StudySync — Small steps toward
                        academic success.
                    </p>
                </footer>

            </div>
        </BrowserRouter>
    );
}