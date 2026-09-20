import { useEffect, useState } from "react";

import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SaveIcon from "@mui/icons-material/Save";

import Navbar from "../components/Navbar";
import { useUser } from "../context/UserContext";

function Profile() {
  const { user, updateUser } = useUser();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (!name.trim() || !email.trim()) {
      setError("Please fill in all fields.");
      return;
    }

    const updatedUser = {
      ...user,
      name: name.trim(),
      email: email.trim(),
    };

    updateUser(updatedUser);

    setSuccess(true);
  };

  return (
    <>
      <Navbar />

      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "background.default",
          py: 5,
        }}
      >
        <Container maxWidth="sm">
          <Box
            sx={{
              textAlign: "center",
              mb: 4,
            }}
          >
            <AccountCircleIcon
              sx={{
                fontSize: 70,
                color: "primary.main",
              }}
            />

            <Typography
              variant="h3"
              fontWeight={800}
              sx={{
                mt: 1,
              }}
            >
              My Profile
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
              }}
            >
              Manage your personal information.
            </Typography>
          </Box>

          <Card
            sx={{
              borderRadius: 4,
            }}
          >
            <CardContent
              sx={{
                p: {
                  xs: 3,
                  sm: 5,
                },
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  mb: 3,
                }}
              >
                <Avatar
                  sx={{
                    width: 90,
                    height: 90,
                    backgroundColor: "primary.main",
                    fontSize: 35,
                  }}
                >
                  {name
                    ? name.charAt(0).toUpperCase()
                    : "U"}
                </Avatar>
              </Box>

              <Typography
                textAlign="center"
                fontWeight={700}
              >
                {user?.role === "admin"
                  ? "Administrator"
                  : "MovieVerse User"}
              </Typography>

              <Divider
                sx={{
                  my: 4,
                }}
              />

              {error && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 3,
                  }}
                >
                  {error}
                </Alert>
              )}

              <Box
                component="form"
                onSubmit={handleSubmit}
              >
                <TextField
                  label="Full Name"
                  fullWidth
                  value={name}
                  onChange={(e) =>
                    setName(e.target.value)
                  }
                  sx={{
                    mb: 3,
                  }}
                />

                <TextField
                  label="Email"
                  type="email"
                  fullWidth
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  sx={{
                    mb: 3,
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  endIcon={<SaveIcon />}
                >
                  Save Changes
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Container>
      </Box>

      <Snackbar
        open={success}
        autoHideDuration={4000}
        onClose={() =>
          setSuccess(false)
        }
      >
        <Alert
          severity="success"
          onClose={() =>
            setSuccess(false)
          }
          sx={{
            width: "100%",
          }}
        >
          Profile updated successfully!
        </Alert>
      </Snackbar>
    </>
  );
}

export default Profile;