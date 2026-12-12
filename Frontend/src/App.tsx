
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import Counsellor from "./pages/Counsellor";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function AppRoutes() {
  const navigate = useNavigate();

  return (
    <Routes>

      {/* PUBLIC HOME PAGE */}
      <Route path="/counsellor" element={<Counsellor />} />
      <Route
        path="/"
        element={
          <>
            <Navbar
              onLoginClick={() => navigate("/login")}
              onRegisterClick={() => navigate("/register")}
            />

            <Home
              onLoginClick={() => navigate("/login")}
              onRegisterClick={() => navigate("/register")}
            />

            <Footer />
          </>
        }
      />

      {/* LOGIN PAGE */}
      <Route
        path="/login"
        element={
          <Login
            onLogin={() => navigate("/dashboard")}
            onRegisterClick={() => navigate("/register")}
            onHomeClick={() => navigate("/")}
          />
        }
      />

      {/* REGISTER PAGE */}
      <Route
        path="/register"
        element={
          <Register
            onLoginClick={() => navigate("/login")}
            onHomeClick={() => navigate("/")}
          />
        }
      />

      {/* STUDENT DASHBOARD */}
      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      {/* STUDENT PROFILE */}
      <Route
        path="/profile"
        element={
          <>
            <Navbar
              onLoginClick={() => navigate("/login")}
              onRegisterClick={() => navigate("/register")}
            />

            <Profile />

            <button
              onClick={() => navigate("/dashboard")}
              className="back-dashboard-button"
            >
              ← Back to Dashboard
            </button>
          </>
        }
      />

      {/* UNKNOWN PAGE */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
