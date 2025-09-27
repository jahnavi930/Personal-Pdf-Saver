import React, { useState } from "react";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";
import LockOpenIcon from "@mui/icons-material/LockOpen";
import { useNavigate } from "react-router-dom";

export const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Something went wrong");
        return;
      }

      if (!data.user || !data.token) {
        alert("Invalid login response from server");
        return;
      }

      // ✅ Pass token & name to parent
      onLogin({ token: data.token, name: data.user.name });

      // Optional: navigate to upload page
      navigate("/upload");
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
        px: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: { xs: "90%", sm: 400 },
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          borderRadius: 3,
          gap: 3,
        }}
      >
        <LockOpenIcon sx={{ fontSize: 50, color: "#1976d2" }} />
        <Typography variant="h5" fontWeight="bold">
          Login
        </Typography>

        <TextField
          label="Email"
          type="email"
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleLogin}
        >
          Login
        </Button>

        <Typography
          variant="body2"
          sx={{ mt: 1, cursor: "pointer", color: "#1976d2" }}
          onClick={() => navigate("/signup")}
        >
          Don't have an account? Signup
        </Typography>
      </Paper>
    </Box>
  );
};
