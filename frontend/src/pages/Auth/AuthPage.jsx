import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./AuthPage.css";

import { loginUser, registerUser } from "../../services/authService";

import {
    validateUsername,
    validatePassword
} from "./utils/authValidation";

import { formatError } from "./utils/formatAuthError";
import { usePasswordToggle } from "./utils/usePasswordToggle";

// Authentication page that handles both login and registration flows
// Includes form validation, API calls, and password visibility toggle
function AuthPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const {
        isVisible: showPassword,
        toggleVisibility,
        inputType
    } = usePasswordToggle(false);

    const navigate = useNavigate();

    // Handles login and registration submission logic
    // - Validates input
    // - Calls backend auth endpoints
    // - Stores token on login success
    // - Displays formatted errors on failure
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!username.trim() || !password.trim()) {
            setError("Please enter both a username and password.");
            return;
        }

        if (isLogin) {
            try {
                const res = await loginUser(username, password);

                const token = res.data.access_token;
                localStorage.setItem("token", token);

                console.log("LOGIN SUCCESS");
                navigate("/");

            } catch (err) {
                console.log(err);
                setError(formatError(err));
            }

        } else {
            const usernameError = validateUsername(username);
            if (usernameError) {
                setError(usernameError);
                return;
            }

            const passwordError = validatePassword(password);
            if (passwordError) {
                setError(passwordError);
                return;
            }

            try {
                const res = await registerUser(username, password);

                console.log("REGISTER SUCCESS:", res.data);

            } catch (err) {
                console.log(err);
                setError(formatError(err));
            }
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">

                <h2>
                    {isLogin ? "Login" : "Register"}
                </h2>

                <div className="auth-toggle">
                    <button
                        className={isLogin ? "active" : ""}
                        onClick={() => setIsLogin(true)}
                        type="button"
                    >
                        Login
                    </button>

                    <button
                        className={!isLogin ? "active" : ""}
                        onClick={() => setIsLogin(false)}
                        type="button"
                    >
                        Register
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <div className="password-wrapper">
                        <input
                            type={inputType}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            className="toggle-password"
                            onClick={toggleVisibility}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>
                    </div>

                    {typeof error === "string" && error && (
                        <p className="auth-error">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={!username.trim() || !password.trim()}
                    >
                        {isLogin ? "Login" : "Create Account"}
                    </button>

                </form>

            </div>
        </div>
    );
}

export default AuthPage;