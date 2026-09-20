import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  TextField,
  Typography,
  Rating,
} from "@mui/material";

import MovieIcon from "@mui/icons-material/Movie";
import SearchIcon from "@mui/icons-material/Search";
import StarIcon from "@mui/icons-material/Star";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import { useUser } from "../context/UserContext";

const defaultMovies = [
  {
    id: 1,
    title: "Interstellar",
    genre: "Sci-Fi",
    year: 2014,
    rating: 5,
    description:
      "A team of explorers travel through a wormhole in space in search of a new home for humanity.",
    image:
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "The Dark Knight",
    genre: "Action",
    year: 2008,
    rating: 5,
    description:
      "Batman faces one of his greatest enemies while trying to protect Gotham City.",
    image:
      "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Inception",
    genre: "Sci-Fi",
    year: 2010,
    rating: 5,
    description:
      "A skilled thief enters the dreams of others to steal valuable secrets.",
    image:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg",
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    genre: "Action",
    year: 2019,
    rating: 5,
    description:
      "The Avengers come together for one final battle to save the universe.",
    image:
      "https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "The Matrix",
    genre: "Sci-Fi",
    year: 1999,
    rating: 4,
    description:
      "A hacker discovers that reality is not what it seems.",
    image:
      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "Gladiator",
    genre: "Drama",
    year: 2000,
    rating: 5,
    description:
      "A former Roman general seeks revenge after losing everything.",
    image:
      "https://images.unsplash.com/photo-1547234935-80c7145ec969?auto=format&fit=crop&w=900&q=80",
  },
];

function Movies() {
  const navigate = useNavigate();

  const { user } = useUser();

  const [movies, setMovies] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("default");

  const [selectedRatings, setSelectedRatings] = useState({});
  const [reviewTexts, setReviewTexts] = useState({});

  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");

  // Load movies
  useEffect(() => {
    const savedMovies =
      JSON.parse(localStorage.getItem("movieVerseMovies")) || [];

    if (savedMovies.length === 0) {
      localStorage.setItem(
        "movieVerseMovies",
        JSON.stringify(defaultMovies)
      );

      setMovies(defaultMovies);
    } else {
      setMovies(savedMovies);
    }
  }, []);

  // Load reviews
  useEffect(() => {
    const savedReviews =
      JSON.parse(localStorage.getItem("movieVerseReviews")) || [];

    setReviews(savedReviews);

    if (user) {
      const myRatings = {};
      const myTexts = {};

      savedReviews
        .filter(
          (review) =>
            String(review.userId) === String(user.id)
        )
        .forEach((review) => {
          myRatings[review.movieId] = review.rating;
          myTexts[review.movieId] = review.message || "";
        });

      setSelectedRatings(myRatings);
      setReviewTexts(myTexts);
    }
  }, [user]);

  const genres = [
    "All",
    ...new Set(
      movies
        .map((movie) => movie.genre)
        .filter(Boolean)
    ),
  ];

  let filteredMovies = movies.filter((movie) => {
    const title =
      movie.title?.toLowerCase() || "";

    const searchText =
      search.toLowerCase();

    const matchesSearch =
      title.includes(searchText);

    const matchesGenre =
      genre === "All" ||
      movie.genre === genre;

    return matchesSearch && matchesGenre;
  });

  if (sort === "title") {
    filteredMovies.sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  if (sort === "year-new") {
    filteredMovies.sort(
      (a, b) =>
        Number(b.year) -
        Number(a.year)
    );
  }

  if (sort === "year-old") {
    filteredMovies.sort(
      (a, b) =>
        Number(a.year) -
        Number(b.year)
    );
  }

  // Calculate movie average rating
  const getMovieAverageRating = (movie) => {
    const movieReviews = reviews.filter(
      (review) =>
        String(review.movieId) === String(movie.id)
    );

    if (movieReviews.length === 0) {
      return Number(movie.rating) || 0;
    }

    const total = movieReviews.reduce(
      (sum, review) =>
        sum + Number(review.rating || 0),
      0
    );

    return total / movieReviews.length;
  };

  // Submit rating
  const handleSubmitRating = (movie) => {
    if (!user) {
      setMessage("Please login before rating a movie.");
      setSuccess(true);

      setTimeout(() => {
        navigate("/login");
      }, 1000);

      return;
    }

    const rating =
      selectedRatings[movie.id];

    if (!rating) {
      setMessage("Please select a rating from 1 to 5 stars.");
      setSuccess(true);
      return;
    }

    const reviewMessage =
      reviewTexts[movie.id]?.trim() ||
      "Rated this movie.";

    const savedReviews =
      JSON.parse(
        localStorage.getItem("movieVerseReviews")
      ) || [];

    const existingReviewIndex =
      savedReviews.findIndex(
        (review) =>
          String(review.userId) === String(user.id) &&
          String(review.movieId) === String(movie.id)
      );

    const reviewData = {
      id:
        existingReviewIndex !== -1
          ? savedReviews[existingReviewIndex].id
          : Date.now(),

      movieId: movie.id,

      movieTitle: movie.title,

      userId: user.id,

      name: user.name,

      email: user.email,

      rating: rating,

      message: reviewMessage,

      status: "pending",

      date: new Date().toLocaleDateString(),
    };

    let updatedReviews;

    if (existingReviewIndex !== -1) {
      updatedReviews = [...savedReviews];

      updatedReviews[existingReviewIndex] =
        reviewData;
    } else {
      updatedReviews = [
        ...savedReviews,
        reviewData,
      ];
    }

    localStorage.setItem(
      "movieVerseReviews",
      JSON.stringify(updatedReviews)
    );

    setReviews(updatedReviews);

    setMessage(
      `Your ${rating}-star rating for ${movie.title} has been submitted.`
    );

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
        <Container maxWidth="lg">

          {/* Header */}
          <Box
            sx={{
              textAlign: "center",
              mb: 5,
            }}
          >
            <MovieIcon
              sx={{
                fontSize: 65,
                color: "primary.main",
              }}
            />

            <Typography
              variant="h3"
              fontWeight={800}
              sx={{ mt: 1 }}
            >
              Explore Movies 🎬
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Discover your next favorite movie.
            </Typography>
          </Box>

          {/* Search / Filter / Sort */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "2fr 1fr 1fr",
              },
              gap: 2,
              mb: 5,
            }}
          >
            <TextField
              label="Search Movies"
              fullWidth
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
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

            <FormControl fullWidth>
              <InputLabel>
                Genre
              </InputLabel>

              <Select
                value={genre}
                label="Genre"
                onChange={(e) =>
                  setGenre(e.target.value)
                }
              >
                {genres.map((item) => (
                  <MenuItem
                    key={item}
                    value={item}
                  >
                    {item}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>
                Sort
              </InputLabel>

              <Select
                value={sort}
                label="Sort"
                onChange={(e) =>
                  setSort(e.target.value)
                }
              >
                <MenuItem value="default">
                  Default
                </MenuItem>

                <MenuItem value="title">
                  Title A-Z
                </MenuItem>

                <MenuItem value="year-new">
                  Newest Year
                </MenuItem>

                <MenuItem value="year-old">
                  Oldest Year
                </MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Typography
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            {filteredMovies.length} Movies Found
          </Typography>

          {/* Movies */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              gap: 3,
            }}
          >
            {filteredMovies.map((movie) => {
              const averageRating =
                getMovieAverageRating(movie);

              const ratingCount =
                reviews.filter(
                  (review) =>
                    String(review.movieId) ===
                    String(movie.id)
                ).length;

              return (
                <Card
                  key={movie.id}
                  sx={{
                    borderRadius: 3,
                    overflow: "hidden",
                    height: "100%",
                    transition: "0.3s",

                    "&:hover": {
                      transform:
                        "translateY(-7px)",
                      boxShadow: 8,
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="300"
                    image={movie.image}
                    alt={movie.title}
                    sx={{
                      objectFit: "cover",
                    }}
                  />

                  <CardContent>
                    <Typography
                      variant="h5"
                      fontWeight={800}
                    >
                      {movie.title}
                    </Typography>

                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mt: 1,
                        flexWrap: "wrap",
                      }}
                    >
                      <Chip
                        label={movie.genre}
                        color="primary"
                        size="small"
                      />

                      <Typography color="text.secondary">
                        {movie.year}
                      </Typography>
                    </Box>

                    {/* Current Rating */}
                    <Box sx={{ mt: 2 }}>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 0.5 }}
                      >
                        Rating:{" "}
                        {averageRating.toFixed(1)} / 5
                        {ratingCount > 0 &&
                          ` (${ratingCount} reviews)`}
                      </Typography>

                      <Rating
                        value={averageRating}
                        precision={0.1}
                        readOnly
                      />
                    </Box>

                    {/* User Rating */}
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
                        fontWeight={700}
                        sx={{ mb: 1 }}
                      >
                        Rate this movie
                      </Typography>

                      <Rating
                        value={
                          selectedRatings[movie.id] ||
                          0
                        }
                        onChange={(_, value) =>
                          setSelectedRatings({
                            ...selectedRatings,
                            [movie.id]: value,
                          })
                        }
                        size="large"
                        icon={
                          <StarIcon
                            sx={{
                              color:
                                "secondary.main",
                            }}
                          />
                        }
                        emptyIcon={
                          <StarIcon
                            sx={{
                              opacity: 0.3,
                            }}
                          />
                        }
                      />

                      <TextField
                        label="Write a review (optional)"
                        fullWidth
                        multiline
                        rows={2}
                        value={
                          reviewTexts[movie.id] ||
                          ""
                        }
                        onChange={(e) =>
                          setReviewTexts({
                            ...reviewTexts,
                            [movie.id]:
                              e.target.value,
                          })
                        }
                        sx={{ mt: 2 }}
                      />

                      <Button
                        fullWidth
                        variant="contained"
                        sx={{ mt: 2 }}
                        onClick={() =>
                          handleSubmitRating(movie)
                        }
                      >
                        Submit Rating
                      </Button>
                    </Box>

                    <Typography
                      color="text.secondary"
                      sx={{
                        mt: 2,
                        lineHeight: 1.7,
                      }}
                    >
                      {movie.description}
                    </Typography>
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        </Container>
      </Box>

      <Snackbar
        open={success}
        autoHideDuration={3500}
        onClose={() => setSuccess(false)}
      >
        <Alert
          severity={
            message.includes("submitted")
              ? "success"
              : "warning"
          }
          onClose={() => setSuccess(false)}
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default Movies;