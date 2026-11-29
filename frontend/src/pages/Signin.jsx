
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    HardHat,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Building2,
    Truck,
    ShieldCheck
} from "lucide-react";

import API from "../services/api";

function Signin({ onLogin }) {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSignin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await API.post("/auth/signin", {
                email,
                password
            });

            const {
                token,
                id,
                name,
                email: userEmail,
                role
            } = response.data;

            // Validate authentication response
            if (!token || !id || !role || !userEmail) {
                throw new Error(
                    "Authentication information was not received."
                );
            }

            // Store complete logged-in user details
            const user = {
                id,
                name,
                email: userEmail,
                role
            };

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            // Update application login state
            onLogin(user);

            // Navigate to dashboard
            navigate("/");

        } catch (err) {

            const errorMessage = err.response?.data?.message;

            setError(
                typeof errorMessage === "string"
                    ? errorMessage
                    : typeof err.response?.data === "string"
                        ? err.response.data
                        : err.message || "Invalid email or password."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">

            <div className="auth-showcase">

                <div className="auth-brand">
                    <div className="auth-brand-icon">
                        <HardHat size={29} />
                    </div>

                    <span>BuildAsset</span>
                </div>

                <div className="showcase-content">

                    <span className="showcase-tag">
                        CONSTRUCTION MANAGEMENT PLATFORM
                    </span>

                    <h1>
                        Build smarter.
                        <br />
                        <span>Manage better.</span>
                    </h1>

                    <p>
                        One platform to connect equipment owners,
                        contractors and construction projects.
                        Manage your equipment rentals with confidence.
                    </p>

                    <div className="showcase-features">

                        <div className="showcase-feature">
                            <Building2 size={21} />
                            <span>Equipment Management</span>
                        </div>

                        <div className="showcase-feature">
                            <Truck size={21} />
                            <span>Rental & Dispatch Tracking</span>
                        </div>

                        <div className="showcase-feature">
                            <ShieldCheck size={21} />
                            <span>Secure Account Access</span>
                        </div>

                    </div>

                </div>

                <div className="showcase-footer">
                    © 2026 BuildAsset. All rights reserved.
                </div>

            </div>

            <div className="auth-form-section">

                <div className="auth-form-wrapper">

                    <div className="mobile-brand">
                        <HardHat size={27} />
                        <strong>BuildAsset</strong>
                    </div>

                    <div className="auth-heading">
                        <span>WELCOME BACK</span>

                        <h2>Sign in to your account</h2>

                        <p>
                            Enter your details to access your BuildAsset account.
                        </p>
                    </div>

                    <form onSubmit={handleSignin}>

                        <label>Email Address</label>

                        <div className="auth-input-wrapper">
                            <Mail size={19} />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <label>Password</label>

                        <div className="auth-input-wrapper">
                            <Lock size={19} />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />
                                }
                            </button>

                        </div>

                        {error && (
                            <div className="auth-error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="auth-submit-button"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign In"}

                            {!loading && <ArrowRight size={19} />}
                        </button>

                    </form>

                    <div className="auth-signup-link">
                        Don't have an account?
                        <Link to="/signup">Create Account</Link>
                    </div>

                    <div className="auth-security-note">
                        <ShieldCheck size={17} />
                        Your account is protected with secure authentication.
                    </div>

                </div>

            </div>

        </div>
    );
}

export default Signin;
