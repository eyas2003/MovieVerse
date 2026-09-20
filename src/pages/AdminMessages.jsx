import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import MessageIcon from "@mui/icons-material/Message";

import AdminSidebar from "../components/AdminSidebar";

function AdminMessages() {
  const [messages, setMessages] = useState([]);

  const [selectedMessage, setSelectedMessage] =
    useState(null);

  const [openDialog, setOpenDialog] =
    useState(false);


  useEffect(() => {
    loadMessages();
  }, []);


  const loadMessages = () => {
    const savedMessages =
      JSON.parse(
        localStorage.getItem("movieVerseMessages")
      ) || [];

    setMessages(savedMessages);
  };


  const handleView = (message) => {
    setSelectedMessage(message);

    setOpenDialog(true);
  };


  const handleClose = () => {
    setOpenDialog(false);

    setSelectedMessage(null);
  };


  const updateMessageStatus = (id, status) => {
    const updatedMessages = messages.map(
      (message) => {
        if (message.id === id) {
          return {
            ...message,
            status: status,
          };
        }

        return message;
      }
    );


    localStorage.setItem(
      "movieVerseMessages",
      JSON.stringify(updatedMessages)
    );


    setMessages(updatedMessages);


    handleClose();
  };


  const handleApprove = (message) => {
    updateMessageStatus(
      message.id,
      "approved"
    );
  };


  const handleReject = (message) => {
    updateMessageStatus(
      message.id,
      "rejected"
    );
  };


  const getStatusColor = (status) => {
    if (status === "approved") {
      return "success";
    }

    if (status === "rejected") {
      return "error";
    }

    return "warning";
  };


  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >

      <AdminSidebar />



      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          py: 5,
        }}
      >

        <Container maxWidth="lg">


          <Box
            sx={{
              mb: 5,
            }}
          >

            <Typography
              variant="h3"
              fontWeight={800}
            >
              Messages 💬
            </Typography>


            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
              }}
            >
              Manage messages sent by MovieVerse users.
            </Typography>

          </Box>



          <Card
            sx={{
              borderRadius: 3,
            }}
          >

            <CardContent>

              {messages.length === 0 ? (

                <Box
                  sx={{
                    textAlign: "center",
                    py: 6,
                  }}
                >

                  <MessageIcon
                    sx={{
                      fontSize: 60,
                      color: "text.secondary",
                      mb: 2,
                    }}
                  />

                  <Typography
                    variant="h6"
                    fontWeight={700}
                  >
                    No Messages Yet
                  </Typography>


                  <Typography
                    color="text.secondary"
                    sx={{
                      mt: 1,
                    }}
                  >
                    Messages from users will appear here.
                  </Typography>

                </Box>

              ) : (

                <TableContainer>

                  <Table>

                    <TableHead>

                      <TableRow>

                        <TableCell>
                          <b>User</b>
                        </TableCell>

                        <TableCell>
                          <b>Email</b>
                        </TableCell>

                        <TableCell>
                          <b>Subject</b>
                        </TableCell>

                        <TableCell>
                          <b>Status</b>
                        </TableCell>

                        <TableCell>
                          <b>Date</b>
                        </TableCell>

                        <TableCell
                          align="center"
                        >
                          <b>Actions</b>
                        </TableCell>

                      </TableRow>

                    </TableHead>


                    <TableBody>

                      {messages.map(
                        (message) => (

                          <TableRow
                            key={message.id}
                            hover
                          >

                            <TableCell>
                              {message.name}
                            </TableCell>


                            <TableCell>
                              {message.email}
                            </TableCell>


                            <TableCell>
                              {message.subject}
                            </TableCell>


                            <TableCell>

                              <Chip
                                label={
                                  message.status
                                }

                                color={
                                  getStatusColor(
                                    message.status
                                  )
                                }

                                size="small"
                              />

                            </TableCell>


                            <TableCell>
                              {message.date}
                            </TableCell>


                            <TableCell
                              align="center"
                            >

                              <Tooltip
                                title="View Message"
                              >

                                <IconButton
                                  color="primary"

                                  onClick={() =>
                                    handleView(
                                      message
                                    )
                                  }
                                >

                                  <VisibilityIcon />

                                </IconButton>

                              </Tooltip>


                            </TableCell>

                          </TableRow>

                        )
                      )}

                    </TableBody>

                  </Table>

                </TableContainer>

              )}

            </CardContent>

          </Card>

        </Container>

      </Box>




      <Dialog
        open={openDialog}

        onClose={handleClose}

        fullWidth

        maxWidth="sm"
      >

        <DialogTitle>
          Message Details
        </DialogTitle>


        <DialogContent>

          {selectedMessage && (

            <Box>

              <Typography
                variant="h6"
                fontWeight={700}
              >
                {selectedMessage.subject}
              </Typography>


              <Typography
                color="text.secondary"
                sx={{
                  mt: 1,
                }}
              >
                From: {selectedMessage.name}
              </Typography>


              <Typography
                color="text.secondary"
              >
                Email: {selectedMessage.email}
              </Typography>


              <Divider
                sx={{
                  my: 3,
                }}
              />


              <Typography
                sx={{
                  whiteSpace: "pre-line",
                }}
              >
                {selectedMessage.message}
              </Typography>


              <Box
                sx={{
                  mt: 3,
                }}
              >

                <Chip
                  label={
                    selectedMessage.status
                  }

                  color={
                    getStatusColor(
                      selectedMessage.status
                    )
                  }
                />

              </Box>

            </Box>

          )}

        </DialogContent>


        <DialogActions
          sx={{
            p: 2,
          }}
        >

          <Button
            onClick={handleClose}
          >
            Close
          </Button>


          {selectedMessage &&
            selectedMessage.status ===
              "pending" && (

              <>
                <Button
                  color="error"

                  startIcon={
                    <CancelIcon />
                  }

                  onClick={() =>
                    handleReject(
                      selectedMessage
                    )
                  }
                >
                  Reject
                </Button>


                <Button
                  variant="contained"

                  color="success"

                  startIcon={
                    <CheckCircleIcon />
                  }

                  onClick={() =>
                    handleApprove(
                      selectedMessage
                    )
                  }
                >
                  Approve
                </Button>

              </>

            )}

        </DialogActions>

      </Dialog>

    </Box>
  );
}

export default AdminMessages;