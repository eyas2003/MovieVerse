import { useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import MovieIcon from "@mui/icons-material/Movie";
import StarIcon from "@mui/icons-material/Star";

import AdminSidebar from "../components/AdminSidebar";

const defaultMovies = [
  {
    id: 1,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=1000&q=80",
    description:
      "A team of explorers travels through a wormhole in space to find a new home for humanity.",
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?auto=format&fit=crop&w=1000&q=80",
    description:
      "Batman faces a criminal mastermind who wants to create chaos in Gotham City.",
  },
  {
    id: 3,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=80",
    description:
      "A skilled thief enters people's dreams to steal and plant ideas.",
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    year: 2019,
    genre: "Action",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1000&q=80",
    description:
      "The Avengers come together for one final battle to restore the universe.",
  },
  {
    id: 5,
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi",
    rating: 4,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=80",
    description:
      "A computer hacker discovers that the world he knows is a simulated reality.",
  },
  {
    id: 6,
    title: "Gladiator",
    year: 2000,
    genre: "Drama",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1518709594023-6eab9bab7b23?auto=format&fit=crop&w=1000&q=80",
    description:
      "A Roman general seeks revenge after being betrayed and forced into slavery.",
  },
];

function AdminMovies() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("default");

  const [openDialog, setOpenDialog] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);

  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [movieGenre, setMovieGenre] = useState("");
  const [rating, setRating] = useState(5);
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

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

  const saveMovies = (updatedMovies) => {
    setMovies(updatedMovies);
    localStorage.setItem(
      "movieVerseMovies",
      JSON.stringify(updatedMovies)
    );
  };

  const genres = useMemo(() => {
    const uniqueGenres = [
      ...new Set(
        movies
          .map((movie) => movie.genre)
          .filter((item) => item)
      ),
    ];

    return ["All", ...uniqueGenres];
  }, [movies]);

  const filteredMovies = useMemo(() => {
    let result = [...movies];

    if (search.trim()) {
      result = result.filter((movie) =>
        movie.title
          ?.toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    if (genre !== "All") {
      result = result.filter(
        (movie) => movie.genre === genre
      );
    }

    if (sort === "name-asc") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    if (sort === "name-desc") {
      result.sort((a, b) =>
        b.title.localeCompare(a.title)
      );
    }

    if (sort === "year-new") {
      result.sort((a, b) => b.year - a.year);
    }

    if (sort === "year-old") {
      result.sort((a, b) => a.year - b.year);
    }

    if (sort === "rating-high") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [movies, search, genre, sort]);

  const handleOpenAdd = () => {
    setEditingMovie(null);
    setTitle("");
    setYear("");
    setMovieGenre("");
    setRating(5);
    setImage("");
    setDescription("");
    setOpenDialog(true);
  };

  const handleOpenEdit = (movie) => {
    setEditingMovie(movie);
    setTitle(movie.title || "");
    setYear(movie.year || "");
    setMovieGenre(movie.genre || "");
    setRating(movie.rating || 5);
    setImage(movie.image || "");
    setDescription(movie.description || "");
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSubmit = () => {
    if (!title.trim() || !year || !movieGenre.trim()) {
      setSnackbar({
        open: true,
        message: "Please fill in Title, Year and Genre.",
        severity: "error",
      });
      return;
    }

    if (editingMovie) {
      const updatedMovies = movies.map((movie) =>
        movie.id === editingMovie.id
          ? {
              ...movie,
              title: title.trim(),
              year: Number(year),
              genre: movieGenre.trim(),
              rating: Number(rating),
              image:
                image.trim() ||
                "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=80",
              description: description.trim(),
            }
          : movie
      );

      saveMovies(updatedMovies);

      setSnackbar({
        open: true,
        message: "Movie updated successfully.",
        severity: "success",
      });
    } else {
      const newMovie = {
        id: Date.now(),
        title: title.trim(),
        year: Number(year),
        genre: movieGenre.trim(),
        rating: Number(rating),
        image:
          image.trim() ||
          "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=80",
        description: description.trim(),
      };

      const updatedMovies = [...movies, newMovie];

      saveMovies(updatedMovies);

      setSnackbar({
        open: true,
        message: "Movie added successfully.",
        severity: "success",
      });
    }

    setOpenDialog(false);
  };

  const handleDelete = (id) => {
    const movie = movies.find(
      (item) => item.id === id
    );

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${movie?.title}"?`
    );

    if (!confirmDelete) {
      return;
    }

    const updatedMovies = movies.filter(
      (movie) => movie.id !== id
    );

    saveMovies(updatedMovies);

    setSnackbar({
      open: true,
      message: "Movie deleted successfully.",
      severity: "success",
    });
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
          py: 4,
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                md: "row",
              },
              justifyContent: "space-between",
              alignItems: {
                xs: "flex-start",
                md: "center",
              },
              gap: 2,
              mb: 4,
            }}
          >
            <Box>
              <Typography
                variant="h4"
                fontWeight={800}
                sx={{ mb: 1 }}
              >
                Manage Movies
              </Typography>

              <Typography color="text.secondary">
                Add, edit and manage MovieVerse movies
              </Typography>
            </Box>

            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleOpenAdd}
              size="large"
            >
              Add Movie
            </Button>
          </Box>

          <Grid
            container
            spacing={2}
            sx={{ mb: 4 }}
          >
            <Grid size={{ xs: 12, sm: 4 }}>
              <Card>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <MovieIcon
                      sx={{
                        fontSize: 40,
                        color: "primary.main",
                      }}
                    />

                    <Box>
                      <Typography
                        variant="h5"
                        fontWeight={800}
                      >
                        {movies.length}
                      </Typography>

                      <Typography color="text.secondary">
                        Total Movies
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <Card>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <StarIcon
                      sx={{
                        fontSize: 40,
                        color: "secondary.main",
                      }}
                    />

                    <Box>
                      <Typography
                        variant="h5"
                        fontWeight={800}
                      >
                        {movies.length
                          ? (
                              movies.reduce(
                                (sum, movie) =>
                                  sum +
                                  Number(movie.rating || 0),
                                0
                              ) / movies.length
                            ).toFixed(1)
                          : "0.0"}
                      </Typography>

                      <Typography color="text.secondary">
                        Average Rating
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <Card>
                <CardContent>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <MovieIcon
                      sx={{
                        fontSize: 40,
                        color: "info.main",
                      }}
                    />

                    <Box>
                      <Typography
                        variant="h5"
                        fontWeight={800}
                      >
                        {genres.length - 1}
                      </Typography>

                      <Typography color="text.secondary">
                        Genres
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Grid
                container
                spacing={2}
                alignItems="center"
              >
                <Grid size={{ xs: 12, md: 5 }}>
                  <TextField
                    fullWidth
                    label="Search movies"
                    placeholder="Search by movie name..."
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                    slotProps={{
                      input: {
                        startAdornment: (
                          <SearchIcon
                            sx={{
                              mr: 1,
                              color: "text.secondary",
                            }}
                          />
                        ),
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
                  <FormControl fullWidth>
                    <InputLabel>Genre</InputLabel>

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
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
                  <FormControl fullWidth>
                    <InputLabel>Sort</InputLabel>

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

                      <MenuItem value="name-asc">
                        Name A-Z
                      </MenuItem>

                      <MenuItem value="name-desc">
                        Name Z-A
                      </MenuItem>

                      <MenuItem value="year-new">
                        Newest Year
                      </MenuItem>

                      <MenuItem value="year-old">
                        Oldest Year
                      </MenuItem>

                      <MenuItem value="rating-high">
                        Highest Rating
                      </MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          {filteredMovies.length === 0 ? (
            <Card>
              <CardContent
                sx={{
                  textAlign: "center",
                  py: 8,
                }}
              >
                <MovieIcon
                  sx={{
                    fontSize: 70,
                    color: "text.secondary",
                    mb: 2,
                  }}
                />

                <Typography
                  variant="h5"
                  fontWeight={700}
                >
                  No Movies Found
                </Typography>

                <Typography
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Try changing your search or add a new
                  movie.
                </Typography>
              </CardContent>
            </Card>
          ) : (
            <Grid container spacing={3}>
              {filteredMovies.map((movie) => (
                <Grid
                  key={movie.id}
                  size={{
                    xs: 12,
                    sm: 6,
                    md: 4,
                    lg: 3,
                  }}
                >
                  <Card
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      overflow: "hidden",
                      transition: "0.3s",
                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow:
                          "0 12px 30px rgba(0,0,0,0.35)",
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="260"
                      image={
                        movie.image ||
                        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1000&q=80"
                      }
                      alt={movie.title}
                      sx={{
                        objectFit: "cover",
                      }}
                    />

                    <CardContent
                      sx={{
                        flexGrow: 1,
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          alignItems: "flex-start",
                          gap: 1,
                          mb: 1,
                        }}
                      >
                        <Typography
                          variant="h6"
                          fontWeight={800}
                        >
                          {movie.title}
                        </Typography>

                        <Chip
                          label={movie.year}
                          size="small"
                          color="primary"
                        />
                      </Box>

                      <Chip
                        label={movie.genre}
                        size="small"
                        variant="outlined"
                        sx={{
                          width: "fit-content",
                          mb: 1.5,
                        }}
                      />

                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          mb: 1.5,
                        }}
                      >
                        <StarIcon
                          sx={{
                            color: "secondary.main",
                            fontSize: 20,
                            mr: 0.5,
                          }}
                        />

                        <Typography
                          fontWeight={700}
                        >
                          {movie.rating}/5
                        </Typography>
                      </Box>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          mb: 2,
                          display: "-webkit-box",
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                        }}
                      >
                        {movie.description ||
                          "No description available."}
                      </Typography>

                      <Box
                        sx={{
                          display: "flex",
                          gap: 1,
                          mt: "auto",
                        }}
                      >
                        <Button
                          fullWidth
                          variant="outlined"
                          startIcon={<EditIcon />}
                          onClick={() =>
                            handleOpenEdit(movie)
                          }
                        >
                          Edit
                        </Button>

                        <IconButton
                          color="error"
                          onClick={() =>
                            handleDelete(movie.id)
                          }
                          sx={{
                            border: "1px solid",
                            borderColor:
                              "error.main",
                            borderRadius: 2,
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Container>
      </Box>

      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle
          sx={{
            fontWeight: 800,
          }}
        >
          {editingMovie
            ? "Edit Movie"
            : "Add New Movie"}
        </DialogTitle>

        <DialogContent>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              mt: 1,
            }}
          >
            <TextField
              fullWidth
              label="Movie Title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

            <TextField
              fullWidth
              label="Release Year"
              type="number"
              value={year}
              onChange={(e) =>
                setYear(e.target.value)
              }
            />

            <TextField
              fullWidth
              label="Genre"
              placeholder="Action, Drama, Sci-Fi..."
              value={movieGenre}
              onChange={(e) =>
                setMovieGenre(e.target.value)
              }
            />

            <FormControl fullWidth>
              <InputLabel>Rating</InputLabel>

              <Select
                value={rating}
                label="Rating"
                onChange={(e) =>
                  setRating(e.target.value)
                }
              >
                <MenuItem value={1}>1 / 5</MenuItem>
                <MenuItem value={2}>2 / 5</MenuItem>
                <MenuItem value={3}>3 / 5</MenuItem>
                <MenuItem value={4}>4 / 5</MenuItem>
                <MenuItem value={5}>5 / 5</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Image URL"
              placeholder="https://..."
              value={image}
              onChange={(e) =>
                setImage(e.target.value)
              }
            />

            <TextField
              fullWidth
              label="Description"
              multiline
              rows={4}
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button
            onClick={handleCloseDialog}
            color="inherit"
          >
            Cancel
          </Button>

          <Button
            onClick={handleSubmit}
            variant="contained"
            startIcon={
              editingMovie ? (
                <EditIcon />
              ) : (
                <AddIcon />
              )
            }
          >
            {editingMovie
              ? "Save Changes"
              : "Add Movie"}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() =>
          setSnackbar({
            ...snackbar,
            open: false,
          })
        }
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() =>
            setSnackbar({
              ...snackbar,
              open: false,
            })
          }
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default AdminMovies;