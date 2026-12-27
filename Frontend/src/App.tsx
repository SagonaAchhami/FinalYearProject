
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Counsellor from "./pages/Counsellor";
import SavedUniversities from "./pages/SavedUniversities";
import Recommendations from "./pages/Recommendations";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import ExploreUniversities from "./pages/ExploreUniversities";

function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#FFFEFA]">
      <Sidebar />
      <div className="flex-1">
        <Navbar isStudent />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}

function AppRoutes() {
  const navigate = useNavigate();

  return (
    <Routes>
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

      <Route
        path="/register"
        element={
          <Register
            onLoginClick={() => navigate("/login")}
            onHomeClick={() => navigate("/")}
          />
        }
      />

      <Route
        path="/dashboard"
        element={<StudentLayout><Dashboard /></StudentLayout>}
      />
      <Route
  path="/recommendations"
  element={<StudentLayout><Recommendations /></StudentLayout>}
/>
      <Route
  path="/universities"
  element={<StudentLayout><ExploreUniversities /></StudentLayout>}
/>

      <Route
        path="/profile"
        element={<StudentLayout><Profile /></StudentLayout>}
      />

      <Route
        path="/counsellor"
        element={<StudentLayout><Counsellor /></StudentLayout>}
      />

      <Route
        path="/saved-universities"
        element={<StudentLayout><SavedUniversities /></StudentLayout>}
      />

      <Route path="*" element={<Navigate to="/" replace />} />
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
