import React, { useState, useEffect } from "react";
import { Box, Typography, Paper, IconButton, TextField, InputAdornment } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteIcon from "@mui/icons-material/Delete";
import ShareIcon from "@mui/icons-material/Share";
import SearchIcon from "@mui/icons-material/Search";

export const DownloadPage = ({ token }) => {
  const [files, setFiles] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const res = await fetch("http://localhost:5000/files", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setFiles(data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch files!");
    }
  };

  const handleDownload = (id, filename) => {
    fetch(`http://localhost:5000/files/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        window.URL.revokeObjectURL(url);
      });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;
    try {
      const res = await fetch(`http://localhost:5000/files/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        fetchFiles();
      } else {
        alert("Delete failed: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Delete failed!");
    }
  };

  const handleShare = (filename) => {
    alert(`You can share "${filename}" now!`);
  };

  const filteredFiles = files.filter((file) =>
    file.filename.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
        Download PDFs
      </Typography>

      {/* Search bar */}
      <TextField
        fullWidth
        sx={{ maxWidth: 400 }}
        placeholder="Search files..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />

      <Paper
        elevation={3}
        sx={{
          width: { xs: "90%", sm: 400 },
          maxHeight: "60vh",
          overflowY: "auto",
          p: 2,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        {filteredFiles.length === 0 ? (
          <Typography textAlign="center">No files found</Typography>
        ) : (
          filteredFiles.map((file) => (
            <Box
              key={file._id}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 1,
                borderBottom: "1px solid #ccc",
              }}
            >
              <Typography sx={{ wordBreak: "break-all" }}>{file.filename}</Typography>
              <Box>
                <IconButton onClick={() => handleDownload(file._id, file.filename)}>
                  <DownloadIcon />
                </IconButton>
                <IconButton color="error" onClick={() => handleDelete(file._id)}>
                  <DeleteIcon />
                </IconButton>
                <IconButton color="primary" onClick={() => handleShare(file.filename)}>
                  <ShareIcon />
                </IconButton>
              </Box>
            </Box>
          ))
        )}
      </Paper>
    </Box>
  );
};
