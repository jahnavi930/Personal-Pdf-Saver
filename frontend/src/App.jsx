import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import { LoginPage } from "./components/Login";
import { SignupPage } from "./components/Signup";
import { UploadPage } from "./components/upload";
import { DownloadPage } from "./components/Download";

function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage if token exists
  useEffect(() => {
    const token = localStorage.getItem("token");
    const name = localStorage.getItem("name");
    if (token && name) {
      setUser({ name, token });
    }
  }, []);

  // Called from LoginPage on successful login
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("token", userData.token);
    localStorage.setItem("name", userData.name);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("name");
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/upload" /> : <LoginPage onLogin={handleLogin} />}
        />
        <Route
          path="/login"
          element={user ? <Navigate to="/upload" /> : <LoginPage onLogin={handleLogin} />}
        />
        <Route
          path="/signup"
          element={user ? <Navigate to="/upload" /> : <SignupPage />}
        />
        <Route
          path="/upload"
          element={user ? <UploadPage token={user.token} /> : <Navigate to="/login" />}
        />
        <Route
          path="/download"
          element={user ? <DownloadPage token={user.token} /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
