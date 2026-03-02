import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import { logoutUser, checkAuth } from "./features/auth/authSlice";

import Navbar from "./components/layout/Navbar";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Login from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import NotesPage from "./pages/NotesPage";

function App() {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);
  const location = useLocation();

  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/signup";

  useEffect(() => {
    dispatch(checkAuth());
  }, [dispatch]);

  // ⛔ Prevent rendering routes until auth check completes
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        Checking session...
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      {user && !hideNavbar && (
        <Navbar user={user} onLogout={() => dispatch(logoutUser())} />
      )}

      <Routes>
        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<SignupPage />} />

        <Route
          path="/notes"
          element={
            <ProtectedRoute>
              <NotesPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/"
          element={<Navigate to={user ? "/notes" : "/login"} replace />}
        />
      </Routes>
    </div>
  );
}

export default App;
