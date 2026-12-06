
import { useState } from "react";
import type { FormEvent } from "react";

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

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log("Email:", email);
    console.log("Password entered");

    // Temporary login: opens the dashboard.
    // Real authentication will be added with the backend.
    onLogin();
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

          <button type="submit" className="login-button">
            Sign In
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
