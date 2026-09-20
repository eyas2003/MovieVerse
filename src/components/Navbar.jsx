import { useState } from "react";

import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import MovieIcon from "@mui/icons-material/Movie";

import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  const { user, logout } = useUser();

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Movies", path: "/movies" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const closeDrawer = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeDrawer();
    navigate("/login");
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          backgroundColor: "background.paper",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <Toolbar
          sx={{
            maxWidth: "1200px",
            width: "100%",
            mx: "auto",
            minHeight: "75px",
          }}
        >
          {/* Logo */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "white",
              flexGrow: 1,
            }}
          >
            <MovieIcon
              sx={{
                color: "primary.main",
                fontSize: 32,
              }}
            />

            <Typography variant="h6" fontWeight={800}>
              MovieVerse
            </Typography>
          </Box>

          {/* Desktop Navigation */}
          <Box
            sx={{
              display: {
                xs: "none",
                md: "flex",
              },
              alignItems: "center",
              gap: 1,
            }}
          >
            {menuItems.map((item) => (
              <Button
                key={item.name}
                component={Link}
                to={item.path}
                color="inherit"
              >
                {item.name}
              </Button>
            ))}

            {/* Logged In User */}
            {user ? (
              <>
                <Button
                  component={Link}
                  to={
                    user.role === "admin"
                      ? "/admin-dashboard"
                      : "/user-dashboard"
                  }
                  color="inherit"
                  sx={{ ml: 1 }}
                >
                  Dashboard
                </Button>

                {user.role === "user" && (
                  <Button
                    component={Link}
                    to="/profile"
                    color="inherit"
                  >
                    Profile
                  </Button>
                )}

                <Button
                  onClick={handleLogout}
                  color="inherit"
                  sx={{ ml: 1 }}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  component={Link}
                  to="/login"
                  color="inherit"
                  sx={{
                    ml: 1,
                  }}
                >
                  Login
                </Button>

                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  color="primary"
                  sx={{
                    ml: 1,
                  }}
                >
                  Register
                </Button>
              </>
            )}
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            onClick={() => setOpen(true)}
            sx={{
              display: {
                xs: "flex",
                md: "none",
              },
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={closeDrawer}
      >
        <Box
          sx={{
            width: 280,
            height: "100%",
            backgroundColor: "background.paper",
          }}
        >
          {/* Drawer Header */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              p: 2,
            }}
          >
            <MovieIcon
              sx={{
                color: "primary.main",
              }}
            />

            <Typography
              variant="h6"
              fontWeight={800}
            >
              MovieVerse
            </Typography>
          </Box>

          <Divider />

          {/* Main Links */}
          <List>
            {menuItems.map((item) => (
              <ListItem
                key={item.name}
                disablePadding
              >
                <ListItemButton
                  component={Link}
                  to={item.path}
                  onClick={closeDrawer}
                >
                  <ListItemText
                    primary={item.name}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider />

          {/* User Links */}
          <Box sx={{ p: 2 }}>
            {user ? (
              <>
                <Button
                  component={Link}
                  to={
                    user.role === "admin"
                      ? "/admin-dashboard"
                      : "/user-dashboard"
                  }
                  variant="outlined"
                  fullWidth
                  onClick={closeDrawer}
                  sx={{
                    mb: 1,
                  }}
                >
                  Dashboard
                </Button>

                {user.role === "user" && (
                  <Button
                    component={Link}
                    to="/profile"
                    variant="outlined"
                    fullWidth
                    onClick={closeDrawer}
                    sx={{
                      mb: 1,
                    }}
                  >
                    Profile
                  </Button>
                )}

                <Button
                  variant="contained"
                  fullWidth
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  component={Link}
                  to="/login"
                  variant="outlined"
                  fullWidth
                  onClick={closeDrawer}
                  sx={{
                    mb: 1,
                  }}
                >
                  Login
                </Button>

                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  fullWidth
                  onClick={closeDrawer}
                >
                  Register
                </Button>
              </>
            )}
          </Box>
        </Box>
      </Drawer>
    </>
  );
}

export default Navbar;