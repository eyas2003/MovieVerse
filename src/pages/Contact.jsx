import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";

import ContactMailIcon from "@mui/icons-material/ContactMail";
import SendIcon from "@mui/icons-material/Send";

import Navbar from "../components/Navbar";
import { useUser } from "../context/UserContext";

function Contact() {
  const { user } = useUser();

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (!subject || !message) {
      setError("Please fill in all fields.");
      return;
    }

    const savedMessages =
      JSON.parse(
        localStorage.getItem("movieVerseMessages")
      ) || [];

    const newMessage = {
      id: Date.now(),

      userId: user?.id,

      name: user?.name,

      email: user?.email,

      subject: subject,

      message: message,

      status: "pending",

      date: new Date().toLocaleDateString(),
    };

    const updatedMessages = [
      ...savedMessages,
      newMessage,
    ];

    localStorage.setItem(
      "movieVerseMessages",
      JSON.stringify(updatedMessages)
    );

    setSubject("");
    setMessage("");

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
        <Container maxWidth="md">
          <Box
            sx={{
              textAlign: "center",
              mb: 5,
            }}
          >
            <ContactMailIcon
              sx={{
                fontSize: 65,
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
              Contact Us
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
              }}
            >
              Have a question or feedback? Send us a message.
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
                  mb: 4,
                  p: 2,
                  borderRadius: 2,
                  backgroundColor: "rgba(0,0,0,0.03)",
                }}
              >
                <Typography
                  variant="h6"
                  fontWeight={700}
                >
                  Your Information
                </Typography>

                <Typography
                  color="text.secondary"
                  sx={{
                    mt: 1,
                  }}
                >
                  Name: {user?.name}
                </Typography>

                <Typography color="text.secondary">
                  Email: {user?.email}
                </Typography>
              </Box>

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
                  label="Subject"
                  fullWidth
                  value={subject}
                  onChange={(e) =>
                    setSubject(e.target.value)
                  }
                  sx={{
                    mb: 3,
                  }}
                />

                <TextField
                  label="Message"
                  fullWidth
                  multiline
                  rows={6}
                  value={message}
                  onChange={(e) =>
                    setMessage(e.target.value)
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
                  endIcon={<SendIcon />}
                >
                  Send Message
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
          Your message has been sent successfully!
        </Alert>
      </Snackbar>
    </>
  );
}

export default Contact;