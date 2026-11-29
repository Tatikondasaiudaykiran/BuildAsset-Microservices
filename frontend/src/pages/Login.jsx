
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const response = await API.post("/auth/signin", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);

            alert("Login successful!");
            navigate("/");

        } catch (err) {
            console.error(err);
            setError(
                err.response?.data?.message ||
                "Login failed. Check your email and password."
            );
        }
    };

    return (
        <div className="page-content">
            <h1>Contractor Login</h1>

            <form onSubmit={handleLogin} className="form-container">
                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        required
                    />
                </div>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;
