
import { useState } from "react";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <>
      {currentPage === "home" && (
        <>
          <Navbar
            onLoginClick={() => setCurrentPage("login")}
            onRegisterClick={() => setCurrentPage("register")}
          />

          <Home
            onLoginClick={() => setCurrentPage("login")}
            onRegisterClick={() => setCurrentPage("register")}
          />

          <Footer />
        </>
      )}

      {currentPage === "login" && (
        <div>
          <Login onLogin={() => setCurrentPage("dashboard")} />

          <p className="auth-navigation">
            New to Abroguide?{" "}
            <button onClick={() => setCurrentPage("register")}>
              Create an account
            </button>
            {" | "}
            <button onClick={() => setCurrentPage("home")}>
              Home
            </button>
          </p>
        </div>
      )}

      {currentPage === "register" && (
        <div>
          <Register />

          <p className="auth-navigation">
            Already have an account?{" "}
            <button onClick={() => setCurrentPage("login")}>
              Sign in
            </button>
            {" | "}
            <button onClick={() => setCurrentPage("home")}>
              Home
            </button>
          </p>
        </div>
      )}

      {currentPage === "dashboard" && (
        <div>
          <Navbar
            onLoginClick={() => setCurrentPage("login")}
            onRegisterClick={() => setCurrentPage("register")}
          />
          <Dashboard />
        </div>
      )}

      {currentPage === "profile" && (
        <div>
          <Navbar
            onLoginClick={() => setCurrentPage("login")}
            onRegisterClick={() => setCurrentPage("register")}
          />

          <Profile />

          <button
            onClick={() => setCurrentPage("dashboard")}
            style={{ margin: "20px" }}
          >
            Back to Dashboard
          </button>
        </div>
      )}
    </>
  );
}

export default App;
