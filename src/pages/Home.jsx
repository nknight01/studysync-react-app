import { Link } from "react-router-dom";

export default function Home() {
    return (
        <main className="home-page">

            {/* Welcome section */}
            <section className="hero-section">
                <span className="hero-tagline">
                    YOUR SUCCESS STARTS HERE
                </span>

                <h1>Your college life, organized.</h1>

                <p>
                    Manage assignments, track your progress,
                    and stay on top of your academic goals
                    with StudySync.
                </p>

                <div className="hero-buttons">
                    <Link
                        to="/register"
                        className="primary-button"
                    >
                        Get Started
                    </Link>

                    <Link
                        to="/login"
                        className="secondary-button"
                    >
                        Log In
                    </Link>
                </div>
            </section>

            {/* Application features */}
            <section className="features-section">
                <h2>Everything you need to stay on track</h2>

                <p className="features-description">
                    Spend less time organizing and more time
                    focusing on your education.
                </p>

                <div className="features-grid">

                    <article className="feature-card">
                        <span className="feature-icon" aria-hidden="true">
                            📋
                        </span>

                        <h3>Manage Assignments</h3>

                        <p>
                            Create, edit, and organize your
                            coursework and upcoming deadlines
                            in one convenient location.
                        </p>
                    </article>

                    <article className="feature-card">
                        <span className="feature-icon" aria-hidden="true">
                            📊
                        </span>

                        <h3>Track Your Progress</h3>

                        <p>
                            Monitor completed and pending
                            assignments while tracking your
                            overall academic progress.
                        </p>
                    </article>

                    <article className="feature-card">
                        <span className="feature-icon" aria-hidden="true">
                            🔒
                        </span>

                        <h3>Secure Accounts</h3>

                        <p>
                            Access your personal dashboard
                            with an individual account that
                            keeps your assignments separate
                            from other students.
                        </p>
                    </article>

                </div>
            </section>

            {/* Call to action */}
            <section className="home-cta">
                <h2>Ready to take control of your coursework?</h2>

                <p>
                    Start building better study habits today.
                </p>

                <Link
                    to="/register"
                    className="primary-button"
                >
                    Get Started for Free
                </Link>
            </section>

        </main>
    );
}