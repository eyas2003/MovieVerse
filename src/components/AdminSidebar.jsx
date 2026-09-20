import { useState } from "react";

import {
  Box,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import MovieIcon from "@mui/icons-material/Movie";
import PeopleIcon from "@mui/icons-material/People";
import MessageIcon from "@mui/icons-material/Message";
import StarIcon from "@mui/icons-material/Star";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate, useLocation } from "react-router-dom";

import { useUser } from "../context/UserContext";

const drawerWidth = 260;

function AdminSidebar() {
  const [open, setOpen] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useUser();

  const menuItems = [
    {
      name: "Dashboard",
      icon: <DashboardIcon />,
      path: "/admin-dashboard",
    },
    {
      name: "Movies",
      icon: <MovieIcon />,
      path: "/admin/movies",
    },
    {
      name: "Users",
      icon: <PeopleIcon />,
      path: "/admin/users",
    },
    {
      name: "Messages",
      icon: <MessageIcon />,
      path: "/admin/messages",
    },
    {
      name: "Reviews",
      icon: <StarIcon />,
      path: "/admin/reviews",
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <IconButton
        onClick={() => setOpen(!open)}
        sx={{
          position: "fixed",
          top: 15,
          left: open ? 270 : 15,
          zIndex: 1400,
          color: open ? "white" : "primary.main",
          transition: "0.3s",
        }}
      >
        <MenuIcon />
      </IconButton>

      <Drawer
        variant="permanent"
        sx={{
          width: open ? drawerWidth : 0,
          flexShrink: 0,
          transition: "width 0.3s ease",

          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#111827",
            color: "white",
            border: "none",

            transform: open
              ? "translateX(0)"
              : `translateX(-${drawerWidth}px)`,

            transition: "transform 0.3s ease",
          },
        }}
      >
        <Toolbar
          sx={{
            gap: 1,
            minHeight: "80px !important",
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
        </Toolbar>

        <Divider
          sx={{
            borderColor: "rgba(255,255,255,0.1)",
          }}
        />

        <List sx={{ px: 1, mt: 2 }}>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.name}
              onClick={() => navigate(item.path)}
              selected={location.pathname === item.path}
              sx={{
                borderRadius: 2,
                mb: 1,
                py: 1.5,

                "&.Mui-selected": {
                  backgroundColor: "primary.main",
                  color: "white",
                },

                "&.Mui-selected:hover": {
                  backgroundColor: "primary.main",
                },

                "&:hover": {
                  backgroundColor:
                    "rgba(255,255,255,0.08)",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: "inherit",
                  minWidth: 45,
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText primary={item.name} />
            </ListItemButton>
          ))}
        </List>

        <Box
          sx={{
            marginTop: "auto",
            padding: 2,
          }}
        >
          <Divider
            sx={{
              marginBottom: 2,
              borderColor: "rgba(255,255,255,0.1)",
            }}
          />

          <ListItemButton
            onClick={handleLogout}
            sx={{
              borderRadius: 2,
              py: 1.5,

              "&:hover": {
                backgroundColor:
                  "rgba(255,255,255,0.08)",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: "inherit",
                minWidth: 45,
              }}
            >
              <LogoutIcon />
            </ListItemIcon>

            <ListItemText primary="Logout" />
          </ListItemButton>
        </Box>
      </Drawer>
    </>
  );
}

export default AdminSidebar;