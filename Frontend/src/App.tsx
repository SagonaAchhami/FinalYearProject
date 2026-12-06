
import { useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

type Page = "home" | "login" | "register" | "dashboard" | "profile";

function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const goHome = () => setCurrentPage("home");
  const goLogin = () => setCurrentPage("login");
  const goRegister = () => setCurrentPage("register");
  const goDashboard = () => setCurrentPage("dashboard");
  const goProfile = () => setCurrentPage("profile");

  return (
    <>
      {/* PUBLIC HOME PAGE */}
      {currentPage === "home" && (
        <>
          <Navbar
            onLoginClick={goLogin}
            onRegisterClick={goRegister}
          />

          <Home
            onLoginClick={goLogin}
            onRegisterClick={goRegister}
          />

          <Footer />
        </>
      )}

      {/* LOGIN PAGE */}
      {currentPage === "login" && (
  <Login
    onLogin={goDashboard}
    onRegisterClick={goRegister}
    onHomeClick={goHome}
  />
)}
      {/* REGISTRATION PAGE */}
      {currentPage === "register" && (
  <Register
    onLoginClick={goLogin}
    onHomeClick={goHome}
  />
)}

      {/* STUDENT DASHBOARD */}
      {currentPage === "dashboard" && (
        <Dashboard />
      )}

      {/* STUDENT PROFILE */}
      {currentPage === "profile" && (
        <>
          <Navbar
            onLoginClick={goLogin}
            onRegisterClick={goRegister}
          />

          <Profile />

          <button
            onClick={goDashboard}
            className="back-dashboard-button"
          >
            ← Back to Dashboard
          </button>
        </>
      )}
    </>
  );
}

export default App;
