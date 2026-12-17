
import { useState } from "react";
import { Link } from "react-router-dom";
import '../styles/Login.css'
function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    function handleLogin(event) {
        event.preventDefault();

        if (!email.trim() || !password.trim()) {
            alert("Please fill in all fields!");
            return;
        }

        alert("Login successful!");
    }

    return (
        <section className="login-page">
            <div className="login-container">

                <div className="login-header">
                    <h1>Movie<span>Library</span></h1>
                    <p>Welcome back! Login to your account.</p>
                </div>

                <form onSubmit={handleLogin} className="login-form">

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <div className="password-input">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <div className="login-options">
                        <label className="remember-me">
                            <input type="checkbox" />
                            Remember me
                        </label>

                        <Link to="/forgot-password">Forgot Password?</Link>
                    </div>

                    <button type="submit" className="login-btn">
                        Login
                    </button>

                </form>

                <div className="login-register">
                    <p>
                        Don't have an account? <Link to="/register">Register</Link>
                    </p>
                </div>

                <Link to="/" className="back-home">
                    ← Back to Home
                </Link>

            </div>
        </section>
    );
}

export default Login;
