import React, { useState } from "react";
import { AppBar, Toolbar, Typography, Button, IconButton, Box } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DownloadIcon from "@mui/icons-material/Download";
import LogoutIcon from "@mui/icons-material/Logout";
import LoginIcon from '@mui/icons-material/Login';
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";

const Navbar = ({ user, onLogout }) => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          PDF Saver
        </Typography>

        {/* Hamburger menu for mobile */}
        <Box sx={{ display: { xs: "block", sm: "none" } }}>
          <IconButton
            color="inherit"
            onClick={() => setOpenMenu(!openMenu)}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Desktop menu */}
        <Box
          sx={{
            display: { xs: openMenu ? "flex" : "none", sm: "flex" },
            alignItems: "center",
            gap: 2,
          }}
        >
          {!user && (
            <>
              <Button color="inherit" startIcon={<LoginIcon/>} component={Link} to="/login">
                Login
              </Button>
              <Button color="inherit" component={Link} to="/signup">
                Signup
              </Button>
            </>
          )}

          {user && (
            <>
              <Typography>{user.name}</Typography>
              <Button
                color="inherit"
                startIcon={<UploadFileIcon />}
                component={Link}
                to="/upload"
              >
                Upload
              </Button>
              <Button
                color="inherit"
                startIcon={<DownloadIcon />}
                component={Link}
                to="/download"
              >
                Download
              </Button>
              <Button
                color="inherit"
                startIcon={<LogoutIcon />}
                onClick={onLogout}
              >
                Logout
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
