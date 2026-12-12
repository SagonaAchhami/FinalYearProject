
import { useState, type FormEvent } from "react";
import axios from "axios";
import api from "../services/api";

type LoginProps = {
  onLogin: () => void;
  onRegisterClick: () => void;
  onHomeClick: () => void;
};

function Login({
  onLogin,
  onRegisterClick,
  onHomeClick,
}: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const { token, user } = response.data;

      // Store the authentication details for this browser session.
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("user", JSON.stringify(user));

      onLogin();
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.message ||
          "Login failed. Please check your connection and try again."
        );
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <h1 className="logo">
          Abroguide<span>.</span>
        </h1>

        <h2>Welcome Back!</h2>

        <p className="subtitle">
          Sign in to continue your study abroad journey.
        </p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {errorMessage && (
            <p className="auth-error" role="alert">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className="auth-footer">
          <p className="register-text">
            Don't have an account?{" "}
            <button
              type="button"
              className="auth-switch-button"
              onClick={onRegisterClick}
            >
              Create an account
            </button>
          </p>

          <button
            type="button"
            className="back-home-button"
            onClick={onHomeClick}
          >
            ← Back to Home
          </button>
        </div>

      </div>
    </div>
  );
}

export default Login;
