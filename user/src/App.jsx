import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import { useAuth } from "./context/AuthContext";

function App() {
  const { authUser, isLoading } = useAuth();

  // Wait until the stored token has been validated before routing.
  if (isLoading) {
    return (
      <div className="min-h-screen bg-ground flex items-center justify-center text-muted">
        <p className="font-mono text-sm tracking-widest animate-pulse">LOADING…</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-ground overflow-hidden">
      {/* Single restrained atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60rem 60rem at 18% -10%, rgba(86,168,255,0.10), transparent 60%), radial-gradient(50rem 50rem at 100% 110%, rgba(86,168,255,0.06), transparent 55%)",
        }}
      />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: "#1a2230",
            color: "#e8ecf4",
            border: "1px solid #232c3b",
            fontSize: "14px",
          },
        }}
      />
      <Routes>
        <Route
          path="/"
          element={authUser ? <HomePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={authUser ? <ProfilePage /> : <Navigate to="/login" />}
        />
        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to="/" />}
        />
      </Routes>
    </div>
  );
}

export default App;
