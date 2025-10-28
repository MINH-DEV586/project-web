// src/App.tsx
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { LocalService } from "./localService";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/Header";
import Categories from "./pages/Categories";
import Settings from "./pages/Settings";
import Reports from "./pages/Reports";
import { Toaster } from "react-hot-toast";

const App: React.FC = () => {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const email = LocalService.getCurrentUserEmail();
    setUserEmail(email);
    setLoading(false);

    const onStorage = (e: StorageEvent) => {
      if (e.key === "pm_currentUser") {
        setUserEmail(LocalService.getCurrentUserEmail());
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-lg font-semibold">
        Đang tải...
      </div>
    );
  }

  const user = userEmail;

  return (
    <Router>
      {/* ✅ Toast hiển thị toàn app */}
      <Toaster position="top-right" />

      <div className="min-h-screen bg-gray-50">
        {user && <Header />}

        <Routes>
          <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/categories" element={user ? <Categories /> : <Navigate to="/login" />} />
          <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" />} />
          <Route path="/reports" element={user ? <Reports /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
