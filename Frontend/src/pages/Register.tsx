
import { useState, type FormEvent } from "react";
import axios from "axios";
import api from "../services/api";

type RegisterProps = {
  onLoginClick: () => void;
  onHomeClick: () => void;
};

function Register({ onLoginClick, onHomeClick }: RegisterProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match!");
      return;
    }

    if (password.length < 8) {
      setErrorMessage("Password must contain at least 8 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/register", {
        fullName,
        email,
        password,
      });

      setSuccessMessage(
        response.data.message || "Account created successfully!"
      );

      setFullName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(
          error.response?.data?.message ||
          "Registration failed. Please try again."
        );
      } else {
        setErrorMessage("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page min-h-screen flex items-center justify-center px-4 py-3">
      <div className="login-container w-full max-w-md !my-0 !p-6">

        <h1 className="logo">Abroguide<span>.</span></h1>

        <h2>Create Account</h2>

        <p className="subtitle">
          Join Abroguide and start your study abroad journey.
        </p>

        <form onSubmit={handleRegister}>
          <div className="form-group !mb-3">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="form-group !mb-3">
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

          <div className="form-group !mb-3">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <div className="form-group !mb-3">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          {errorMessage && (
            <p className="auth-error" role="alert">{errorMessage}</p>
          )}

          {successMessage && (
            <div className="auth-success" role="status">
              {successMessage}
              <p>You can now sign in to your Abroguide account.</p>
              <button
                type="button"
                className="auth-switch-button"
                onClick={onLoginClick}
              >
                Go to Login
              </button>
            </div>
          )}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <div className="auth-footer">
          <p className="register-text">
            Already have an account?{" "}
            <button
              type="button"
              className="auth-switch-button"
              onClick={onLoginClick}
            >
              Sign in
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

export default Register;
