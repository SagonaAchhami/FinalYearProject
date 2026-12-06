
import { useState, type FormEvent } from "react";

type RegisterProps = {
  onLoginClick: () => void;
  onHomeClick: () => void;
};

function Register({
  onLoginClick,
  onHomeClick,
}: RegisterProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    console.log("Full Name:", fullName);
    console.log("Email:", email);
    console.log("Registration form submitted!");

    alert("Registration form is working!");
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <h1 className="logo">
          Abroguide<span>.</span>
        </h1>

        <h2>Create Account</h2>

        <p className="subtitle">
          Join Abroguide and start your study abroad journey.
        </p>

        <form onSubmit={handleRegister}>
          <div className="form-group">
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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />
          </div>

          <div className="form-group">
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

          <button type="submit" className="login-button">
            Create Account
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
