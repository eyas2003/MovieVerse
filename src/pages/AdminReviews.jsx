import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Rating,
  TextField,
  Typography,
} from "@mui/material";

import StarIcon from "@mui/icons-material/Star";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import MovieIcon from "@mui/icons-material/Movie";

import AdminSidebar from "../components/AdminSidebar";

function AdminReviews() {
  const [reviews, setReviews] = useState(() => {
    const savedReviews =
      localStorage.getItem("movieVerseReviews");

    return savedReviews
      ? JSON.parse(savedReviews)
      : [];
  });

  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "movieVerseReviews",
      JSON.stringify(reviews)
    );
  }, [reviews]);

  const handleStatusChange = (
    id,
    newStatus
  ) => {
    const updatedReviews = reviews.map(
      (review) =>
        review.id === id
          ? {
              ...review,
              status: newStatus,
            }
          : review
    );

    setReviews(updatedReviews);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) {
      return;
    }

    const updatedReviews =
      reviews.filter(
        (review) => review.id !== id
      );

    setReviews(updatedReviews);
  };

  const filteredReviews = reviews.filter(
    (review) => {
      const name =
        review.name || "";

      const movieTitle =
        review.movieTitle || "";

      const message =
        review.message || "";

      const searchText =
        search.toLowerCase();

      return (
        name
          .toLowerCase()
          .includes(searchText) ||
        movieTitle
          .toLowerCase()
          .includes(searchText) ||
        message
          .toLowerCase()
          .includes(searchText)
      );
    }
  );

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor:
          "background.default",
      }}
    >
      <AdminSidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          py: 4,
        }}
      >
        <Container maxWidth="xl">

          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Typography
              variant="h3"
              fontWeight={800}
            >
              Movie Reviews ⭐
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Manage movie ratings and user reviews
            </Typography>
          </Box>

          {/* Search */}
          <TextField
            fullWidth
            placeholder="Search by movie, user, or review..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            sx={{ mb: 4 }}
            InputProps={{
              startAdornment: (
                <SearchIcon
                  sx={{
                    mr: 1,
                    color: "text.secondary",
                  }}
                />
              ),
            }}
          />

          {/* Reviews */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, 1fr)",
              },
              gap: 3,
            }}
          >
            {filteredReviews.length === 0 ? (
              <Card
                sx={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  py: 6,
                  borderRadius: 3,
                }}
              >
                <StarIcon
                  sx={{
                    fontSize: 70,
                    color: "primary.main",
                    mb: 2,
                  }}
                />

                <Typography
                  variant="h6"
                  fontWeight={700}
                >
                  No Reviews Found
                </Typography>

                <Typography
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  User movie ratings will appear here.
                </Typography>
              </Card>
            ) : (
              filteredReviews.map(
                (review) => (
                  <Card
                    key={review.id}
                    sx={{
                      height: "100%",
                      borderRadius: 3,
                    }}
                  >
                    <CardContent>

                      {/* Top */}
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          alignItems:
                            "flex-start",
                          gap: 2,
                        }}
                      >
                        <Box>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems:
                                "center",
                              gap: 1,
                            }}
                          >
                            <MovieIcon
                              sx={{
                                color:
                                  "primary.main",
                              }}
                            />

                            <Typography
                              variant="h6"
                              fontWeight={800}
                            >
                              {review.movieTitle ||
                                "Unknown Movie"}
                            </Typography>
                          </Box>

                          <Typography
                            color="text.secondary"
                            sx={{ mt: 1 }}
                          >
                            By: {review.name}
                          </Typography>

                          <Typography
                            variant="body2"
                            color="text.secondary"
                          >
                            {review.email}
                          </Typography>
                        </Box>

                        <Chip
                          label={
                            review.status ||
                            "pending"
                          }
                          color={
                            review.status ===
                            "approved"
                              ? "success"
                              : review.status ===
                                "rejected"
                              ? "error"
                              : "warning"
                          }
                          size="small"
                        />
                      </Box>

                      {/* Rating */}
                      <Box sx={{ mt: 3 }}>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mb: 0.5 }}
                        >
                          Rating
                        </Typography>

                        <Box
                          sx={{
                            display: "flex",
                            alignItems:
                              "center",
                            gap: 1,
                          }}
                        >
                          <Rating
                            value={
                              Number(
                                review.rating
                              ) || 0
                            }
                            readOnly
                          />

                          <Typography
                            fontWeight={700}
                          >
                            {review.rating || 0}/5
                          </Typography>
                        </Box>
                      </Box>

                      {/* Review text */}
                      <Box
                        sx={{
                          mt: 3,
                          p: 2,
                          borderRadius: 2,
                          backgroundColor:
                            "rgba(255,255,255,0.03)",
                        }}
                      >
                        <Typography
                          color="text.secondary"
                          sx={{
                            lineHeight: 1.7,
                          }}
                        >
                          {review.message ||
                            "No written review."}
                        </Typography>
                      </Box>

                      {/* Date */}
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mt: 2 }}
                      >
                        Date:{" "}
                        {review.date || "N/A"}
                      </Typography>

                      {/* Actions */}
                      <Box
                        sx={{
                          display: "flex",
                          gap: 1,
                          flexWrap: "wrap",
                          mt: 3,
                        }}
                      >
                        <Button
                          variant="contained"
                          color="success"
                          startIcon={
                            <CheckCircleIcon />
                          }
                          onClick={() =>
                            handleStatusChange(
                              review.id,
                              "approved"
                            )
                          }
                        >
                          Approve
                        </Button>

                        <Button
                          variant="outlined"
                          color="error"
                          startIcon={
                            <CancelIcon />
                          }
                          onClick={() =>
                            handleStatusChange(
                              review.id,
                              "rejected"
                            )
                          }
                        >
                          Reject
                        </Button>

                        <Button
                          variant="text"
                          color="error"
                          startIcon={
                            <DeleteIcon />
                          }
                          onClick={() =>
                            handleDelete(
                              review.id
                            )
                          }
                        >
                          Delete
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                )
              )
            )}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default AdminReviews;