import React, { useState } from "react";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useNavigate } from "react-router-dom";

export const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!name || !email || !password) return alert("Please fill all fields");
    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (res.ok || res.status === 201) {
        alert("Signup successful! Please login.");
        navigate("/login");
      } else {
        alert(data.message);
      }
    } catch {
      alert("Something went wrong");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#f5f5f5", px: 2 }}>
      <Paper elevation={3} sx={{ p: 4, width: { xs: "90%", sm: 400 }, display: "flex", flexDirection: "column", alignItems: "center", borderRadius: 3, gap: 3 }}>
        <PersonAddIcon sx={{ fontSize: 50, color: "#1976d2" }} />
        <Typography variant="h5" fontWeight="bold">Signup</Typography>
        <TextField label="Name" fullWidth value={name} onChange={(e) => setName(e.target.value)} />
        <TextField label="Email" type="email" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField label="Password" type="password" fullWidth value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button variant="contained" color="primary" fullWidth onClick={handleSignup}>Signup</Button>
        <Typography variant="body2" sx={{ mt: 1, cursor: "pointer", color: "#1976d2" }} onClick={() => navigate("/login")}>
          Already have an account? Login
        </Typography>
      </Paper>
    </Box>
  );
};
