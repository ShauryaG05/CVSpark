import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";
import { useAuth } from "../Hooks/useAuth";

function Signup() {
    const { handleRegister } = useAuth();
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [position, setPosition] = useState("");
    const [confirmpassword, setConfirmpassword] = useState("");
    const [statusMessage, setStatusMessage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSignup(e) {
        e.preventDefault();
        setStatusMessage(null);

        if (password !== confirmpassword) {
            setStatusMessage({
                type: "error",
                text: "Passwords do not match. Verify both fields before continuing."
            });
            return;
        }

        setIsSubmitting(true);

        try {
            const result = await handleRegister({
                username,
                email,
                password,
                target_role: position
            });
            setStatusMessage({
                type: "success",
                text: result?.message || "User registered successfully."
            });
        } catch (error) {
            setStatusMessage({
                type: "error",
                text: error.response?.data?.message || "Registration failed."
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className="bmw-register-page">
            <header className="bmw-top-nav">
                <div className="bmw-top-nav__inner">
                    <Link to="/auth/register" className="bmw-brand" aria-label="CVSpark">
                        <span className="bmw-brand__bars" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </span>
                        <span className="bmw-brand__wordmark">CVSPARK M</span>
                    </Link>

                    <nav className="bmw-nav-cluster" aria-label="Authentication Navigation">
                        <Link to="/auth/register" className="bmw-nav-link bmw-nav-link--active">
                            Register
                        </Link>
                        <Link to="/auth/login" className="bmw-nav-link">
                            Login
                        </Link>
                    </nav>
                </div>
            </header>

            <main className="bmw-register-main">
                <section className="bmw-register-editorial" aria-labelledby="register-hero-title">
                    <div className="bmw-m-stripe" aria-hidden="true">
                        <span className="bmw-m-stripe__light" />
                        <span className="bmw-m-stripe__dark" />
                        <span className="bmw-m-stripe__red" />
                    </div>

                    <p className="bmw-label-uppercase">Account Onboarding // Performance Profile</p>

                    <h1 id="register-hero-title" className="bmw-display-hero">
                        BUILT FOR PRECISION CAREERS.
                    </h1>

                    <p className="bmw-body-lead">
                        Create your CVSpark profile to calibrate resume intelligence, target role positioning, and application readiness from one unified cockpit.
                    </p>

                    <div className="bmw-spec-grid" aria-label="Platform Specifications">
                        <div className="bmw-spec-cell">
                            <span className="bmw-spec-cell__value">01</span>
                            <span className="bmw-spec-cell__label">Unified Profile</span>
                        </div>
                        <div className="bmw-spec-cell">
                            <span className="bmw-spec-cell__value">100%</span>
                            <span className="bmw-spec-cell__label">Role Calibrated</span>
                        </div>
                        <div className="bmw-spec-cell">
                            <span className="bmw-spec-cell__value">JWT</span>
                            <span className="bmw-spec-cell__label">Secured Access</span>
                        </div>
                    </div>
                </section>

                <section className="bmw-register-card" aria-label="Sign-up Form">
                    <div className="bmw-m-stripe" aria-hidden="true">
                        <span className="bmw-m-stripe__light" />
                        <span className="bmw-m-stripe__dark" />
                        <span className="bmw-m-stripe__red" />
                    </div>

                    <div className="bmw-register-card__header">
                        <h2 className="bmw-register-card__title">Create Account</h2>
                        <p className="bmw-register-card__subtitle">
                            Enter your credentials and target role to initialize your workspace.
                        </p>
                    </div>

                    <form className="bmw-register-form" onSubmit={handleSignup}>
                        <div className="bmw-field-row">
                            <div className="bmw-field">
                                <label htmlFor="register-username" className="bmw-field__label">
                                    Username
                                </label>
                                <input
                                    id="register-username"
                                    className="bmw-text-input"
                                    type="text"
                                    placeholder="Enter username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="bmw-field">
                                <label htmlFor="register-position" className="bmw-field__label">
                                    Target Role (optional)
                                </label>
                                <input
                                    id="register-position"
                                    className="bmw-text-input"
                                    type="text"
                                    placeholder="e.g. Frontend Engineer"
                                    value={position}
                                    onChange={(e) => setPosition(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="bmw-field">
                            <label htmlFor="register-email" className="bmw-field__label">
                                Email Address
                            </label>
                            <input
                                id="register-email"
                                className="bmw-text-input"
                                type="email"
                                placeholder="name@domain.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="bmw-field-row">
                            <div className="bmw-field">
                                <label htmlFor="register-password" className="bmw-field__label">
                                    Password
                                </label>
                                <input
                                    id="register-password"
                                    className="bmw-text-input"
                                    type="password"
                                    placeholder="Create password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="bmw-field">
                                <label htmlFor="register-confirm-password" className="bmw-field__label">
                                    Confirm Password
                                </label>
                                <input
                                    id="register-confirm-password"
                                    className="bmw-text-input"
                                    type="password"
                                    placeholder="Repeat password"
                                    value={confirmpassword}
                                    onChange={(e) => setConfirmpassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {statusMessage && (
                            <div
                                className={`bmw-status-callout bmw-status-callout--${statusMessage.type}`}
                                role="status"
                            >
                                {statusMessage.text}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="bmw-button-primary"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "INITIALIZING..." : "REGISTER ACCOUNT"}
                        </button>
                    </form>

                    <div className="bmw-register-card__footer">
                        <span className="bmw-register-card__prompt">
                            Already registered with CVSpark?
                        </span>
                        <Link to="/auth/login" className="bmw-text-link">
                            Sign In →
                        </Link>
                    </div>
                </section>
            </main>

            <footer className="bmw-footer">
                <div className="bmw-footer__inner">
                    <p className="bmw-caption">CVSPARK // ENGINEERED ACCOUNT ACCESS</p>
                    <p className="bmw-caption">ALL RIGHTS RESERVED</p>
                </div>
            </footer>
        </div>
    );
}

export default Signup;
