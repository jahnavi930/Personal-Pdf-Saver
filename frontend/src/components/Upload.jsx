import React, { useState } from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";

export const UploadPage = ({ token }) => {
  const [files, setFiles] = useState([]);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFiles(Array.from(e.target.files));
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert("Please select files first!");
      return;
    }

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    try {
      const res = await fetch("http://localhost:5000/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`, // JWT token
        },
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        setResult(data.uploaded); // show uploaded files
        setFiles([]); // clear selection
      } else {
        alert("Upload failed: " + data.message);
      }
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
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        px: 2,
      }}
    >
      <Typography variant="h4" fontWeight="bold">
        Upload Your PDFs
      </Typography>

      <Paper
        elevation={3}
        sx={{
          width: { xs: "90%", sm: 400 },
          height: 200,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          border: "2px dashed #1976d2",
          cursor: "pointer",
        }}
        onClick={() => document.getElementById("fileInput").click()}
      >
        <UploadFileIcon sx={{ fontSize: 50, color: "#1976d2" }} />
        <Typography>
          {files.length > 0
            ? `${files.length} file(s) selected`
            : "Click here or drag files to upload"}
        </Typography>
      </Paper>

      <input
        type="file"
        id="fileInput"
        style={{ display: "none" }}
        multiple
        onChange={handleFileChange}
      />

      <Button
        variant="contained"
        color="primary"
        onClick={handleUpload}
        startIcon={<UploadFileIcon />}
      >
        Upload
      </Button>

      {result && (
        <Box sx={{ marginTop: 3, textAlign: "center" }}>
          <Typography variant="h6">Upload Results:</Typography>
          {result.map((file, idx) => (
            <Typography key={idx}>
              {file.filename} → {file.status === "replaced" ? "♻️ Replaced" : "✅ New"}
            </Typography>
          ))}
        </Box>
      )}
    </Box>
  );
};
