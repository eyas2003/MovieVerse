import { useEffect, useState } from "react";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";

import MovieIcon from "@mui/icons-material/Movie";
import MessageIcon from "@mui/icons-material/Message";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ExploreIcon from "@mui/icons-material/Explore";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import { useUser } from "../context/UserContext";

function UserDashboard() {
  const navigate = useNavigate();

  const { user } = useUser();

  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const savedMovies =
      JSON.parse(localStorage.getItem("movieVerseMovies")) || [];

    setMovies(savedMovies);
  }, []);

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
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="h3"
              fontWeight={800}
            >
              Welcome, {user?.name} 👋
            </Typography>

            <Typography
              color="text.secondary"
              sx={{
                mt: 1,
                fontSize: "1.1rem",
              }}
            >
              Discover and explore amazing movies with MovieVerse.
            </Typography>
          </Box>

          <Card
            sx={{
              mb: 5,
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                }}
              >
                <MovieIcon
                  sx={{
                    fontSize: 60,
                    color: "primary.main",
                  }}
                />

                <Box>
                  <Typography color="text.secondary">
                    Available Movies
                  </Typography>

                  <Typography
                    variant="h3"
                    fontWeight={800}
                  >
                    {movies.length}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Typography
            variant="h5"
            fontWeight={800}
            sx={{ mb: 3 }}
          >
            Quick Actions
          </Typography>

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
            <Card
              sx={{
                borderRadius: 3,
                textAlign: "center",
                p: 2,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <CardContent>
                <ExploreIcon
                  sx={{
                    fontSize: 50,
                    color: "primary.main",
                  }}
                />

                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{ mt: 2 }}
                >
                  Browse Movies
                </Typography>

                <Typography
                  color="text.secondary"
                  sx={{
                    mt: 1,
                    mb: 2,
                  }}
                >
                  Explore our movie collection.
                </Typography>

                <Button
                  variant="contained"
                  onClick={() => navigate("/movies")}
                >
                  Explore
                </Button>
              </CardContent>
            </Card>

            <Card
              sx={{
                borderRadius: 3,
                textAlign: "center",
                p: 2,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <CardContent>
                <MessageIcon
                  sx={{
                    fontSize: 50,
                    color: "primary.main",
                  }}
                />

                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{ mt: 2 }}
                >
                  Contact Admin
                </Typography>

                <Typography
                  color="text.secondary"
                  sx={{
                    mt: 1,
                    mb: 2,
                  }}
                >
                  Send feedback or a message.
                </Typography>

                <Button
                  variant="contained"
                  onClick={() => navigate("/contact")}
                >
                  Send Message
                </Button>
              </CardContent>
            </Card>

            <Card
              sx={{
                borderRadius: 3,
                textAlign: "center",
                p: 2,
                transition: "0.3s",
                "&:hover": {
                  transform: "translateY(-5px)",
                },
              }}
            >
              <CardContent>
                <AccountCircleIcon
                  sx={{
                    fontSize: 50,
                    color: "primary.main",
                  }}
                />

                <Typography
                  variant="h6"
                  fontWeight={700}
                  sx={{ mt: 2 }}
                >
                  My Profile
                </Typography>

                <Typography
                  color="text.secondary"
                  sx={{
                    mt: 1,
                    mb: 2,
                  }}
                >
                  View and edit your information.
                </Typography>

                <Button
                  variant="contained"
                  onClick={() => navigate("/profile")}
                >
                  Profile
                </Button>
              </CardContent>
            </Card>
          </Box>

          <Box sx={{ mt: 6 }}>
            <Typography
              variant="h5"
              fontWeight={800}
              sx={{ mb: 3 }}
            >
              Latest Movies 🎬
            </Typography>

            {movies.length === 0 ? (
              <Card
                sx={{
                  borderRadius: 3,
                  textAlign: "center",
                  py: 5,
                }}
              >
                <Typography color="text.secondary">
                  No movies available yet.
                </Typography>
              </Card>
            ) : (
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
                {movies
                  .slice(-3)
                  .reverse()
                  .map((movie) => (
                    <Card
                      key={movie.id}
                      sx={{
                        borderRadius: 3,
                        transition: "0.3s",
                        "&:hover": {
                          transform: "translateY(-5px)",
                        },
                      }}
                    >
                      <CardContent>
                        <MovieIcon
                          sx={{
                            fontSize: 45,
                            color: "primary.main",
                          }}
                        />

                        <Typography
                          variant="h6"
                          fontWeight={700}
                          sx={{ mt: 2 }}
                        >
                          {movie.title}
                        </Typography>

                        <Typography
                          color="text.secondary"
                          sx={{ mt: 1 }}
                        >
                          Genre: {movie.genre}
                        </Typography>

                        <Typography color="text.secondary">
                          Year: {movie.year}
                        </Typography>
                      </CardContent>
                    </Card>
                  ))}
              </Box>
            )}
          </Box>
        </Container>
      </Box>
    </>
  );
}

export default UserDashboard;