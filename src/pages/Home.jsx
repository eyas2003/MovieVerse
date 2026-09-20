import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Rating,
  Stack,
  Typography,
} from "@mui/material";

import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import MovieFilterIcon from "@mui/icons-material/MovieFilter";
import FavoriteIcon from "@mui/icons-material/Favorite";
import SearchIcon from "@mui/icons-material/Search";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";

import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const movies = [
  {
    title: "Interstellar",
    genre: "Sci-Fi",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "The Dark Knight",
    genre: "Action",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Inception",
    genre: "Thriller",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80",
  },
];

const features = [
  {
    icon: <MovieFilterIcon />,
    title: "Huge Movie Collection",
    description:
      "Explore a wide collection of movies from different genres and categories.",
  },
  {
    icon: <SearchIcon />,
    title: "Easy Discovery",
    description:
      "Search and filter movies quickly to find exactly what you want to watch.",
  },
  {
    icon: <FavoriteIcon />,
    title: "Save Your Favorites",
    description:
      "Keep your favorite movies in one place and access them anytime.",
  },
];

const reviews = [
  {
    name: "Sarah",
    review:
      "MovieVerse makes discovering movies simple and enjoyable.",
    rating: 5,
  },
  {
    name: "Omar",
    review:
      "The design is clean and finding movies is extremely easy.",
    rating: 5,
  },
  {
    name: "Lina",
    review:
      "I love the movie collection and the simple user experience.",
    rating: 4,
  },
];

function Landing() {
  return (
    <Box
      sx={{
        backgroundColor: "background.default",
        minHeight: "100vh",
      }}
    >
      <Navbar />

      <Box
        sx={{
          position: "relative",
          minHeight: {
            xs: "75vh",
            md: "85vh",
          },
          display: "flex",
          alignItems: "center",
          overflow: "hidden",

          backgroundImage:
            "linear-gradient(90deg, rgba(11,15,25,0.98) 0%, rgba(11,15,25,0.82) 45%, rgba(11,15,25,0.45) 100%), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=85')",

          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              maxWidth: "700px",
              py: {
                xs: 8,
                md: 10,
              },
            }}
          >
            <Typography
              sx={{
                color: "primary.main",
                fontWeight: 700,
                letterSpacing: 2,
                mb: 2,
              }}
            >
              YOUR MOVIE EXPERIENCE
            </Typography>

            <Typography
              variant="h1"
              sx={{
                fontSize: {
                  xs: "2.8rem",
                  sm: "4rem",
                  md: "5.5rem",
                },
                lineHeight: 1.05,
                fontWeight: 900,
                mb: 3,
              }}
            >
              Discover.
              <br />
              Watch.
              <br />

              <Box
                component="span"
                sx={{
                  color: "primary.main",
                }}
              >
                Enjoy.
              </Box>
            </Typography>

            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                maxWidth: "600px",
                lineHeight: 1.7,
                mb: 4,
              }}
            >
              Discover your next favorite movie with MovieVerse.
              Explore amazing stories, save your favorites and
              enjoy a better movie experience.
            </Typography>

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={2}
            >
              <Button
                component={Link}
                to="/movies"
                variant="contained"
                color="primary"
                size="large"
                startIcon={<PlayArrowIcon />}
                sx={{
                  px: 4,
                  py: 1.5,
                }}
              >
                Explore Movies
              </Button>

              <Button
                component={Link}
                to="/register"
                variant="outlined"
                color="inherit"
                size="large"
                sx={{
                  px: 4,
                  py: 1.5,
                }}
              >
                Create Account
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          py: {
            xs: 7,
            md: 10,
          },
        }}
      >
        <Box
          sx={{
            mb: 5,
          }}
        >
          <Typography
            color="primary"
            fontWeight={700}
            sx={{
              letterSpacing: 1,
            }}
          >
            TRENDING NOW
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              mt: 1,
              fontSize: {
                xs: "2rem",
                md: "3rem",
              },
            }}
          >
            Popular Movies
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              mt: 1,
              maxWidth: "600px",
            }}
          >
            Explore some of the most popular movies on MovieVerse.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {movies.map((movie) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={movie.title}
            >
              <Card
                sx={{
                  height: "100%",
                  overflow: "hidden",
                  transition: "0.3s",

                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow:
                      "0 15px 35px rgba(0,0,0,0.4)",
                  },
                }}
              >
                <Box
                  component="img"
                  src={movie.image}
                  alt={movie.title}
                  sx={{
                    width: "100%",
                    height: 300,
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                <CardContent>
                  <Typography
                    variant="h5"
                    fontWeight={700}
                  >
                    {movie.title}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{
                      mt: 0.5,
                      mb: 1,
                    }}
                  >
                    {movie.genre}
                  </Typography>

                  <Rating
                    value={movie.rating}
                    precision={0.1}
                    readOnly
                  />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            textAlign: "center",
            mt: 5,
          }}
        >
          <Button
            component={Link}
            to="/movies"
            variant="outlined"
            color="primary"
          >
            View All Movies
          </Button>
        </Box>
      </Container>

      <Box
        sx={{
          backgroundColor: "background.paper",
          py: {
            xs: 7,
            md: 10,
          },
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              textAlign: "center",
              mb: 6,
            }}
          >
            <Typography
              color="primary"
              fontWeight={700}
            >
              WHY MOVIEVERSE?
            </Typography>

            <Typography
              variant="h3"
              fontWeight={800}
              sx={{
                mt: 1,
                fontSize: {
                  xs: "2rem",
                  md: "3rem",
                },
              }}
            >
              Everything You Need
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {features.map((feature) => (
              <Grid
                item
                xs={12}
                md={4}
                key={feature.title}
              >
                <Card
                  sx={{
                    height: "100%",
                    textAlign: "center",
                    p: 2,
                  }}
                >
                  <Box
                    sx={{
                      color: "primary.main",
                      mb: 2,
                    }}
                  >
                    {feature.icon}
                  </Box>

                  <Typography
                    variant="h5"
                    fontWeight={700}
                    mb={1}
                  >
                    {feature.title}
                  </Typography>

                  <Typography
                    color="text.secondary"
                    lineHeight={1.7}
                  >
                    {feature.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          py: {
            xs: 7,
            md: 10,
          },
        }}
      >
        <Box
          sx={{
            textAlign: "center",
            mb: 6,
          }}
        >
          <Typography
            color="primary"
            fontWeight={700}
          >
            USER REVIEWS
          </Typography>

          <Typography
            variant="h3"
            fontWeight={800}
            sx={{
              mt: 1,
              fontSize: {
                xs: "2rem",
                md: "3rem",
              },
            }}
          >
            What Our Users Say
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {reviews.map((review) => (
            <Grid
              item
              xs={12}
              md={4}
              key={review.name}
            >
              <Card
                sx={{
                  height: "100%",
                  p: 2,
                }}
              >
                <CardContent>
                  <Rating
                    value={review.rating}
                    readOnly
                  />

                  <Typography
                    sx={{
                      mt: 2,
                      mb: 3,
                      lineHeight: 1.7,
                    }}
                  >
                    "{review.review}"
                  </Typography>

                  <Typography
                    fontWeight={700}
                  >
                    {review.name}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box
        sx={{
          backgroundColor: "primary.main",
          py: {
            xs: 7,
            md: 9,
          },
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <LocalMoviesIcon
            sx={{
              fontSize: 55,
              mb: 2,
            }}
          />

          <Typography
            variant="h3"
            fontWeight={800}
            sx={{
              fontSize: {
                xs: "2rem",
                md: "3rem",
              },
            }}
          >
            Ready to Discover Your Next Movie?
          </Typography>

          <Typography
            sx={{
              mt: 2,
              mb: 4,
              opacity: 0.9,
            }}
          >
            Join MovieVerse and start exploring amazing movies today.
          </Typography>

          <Button
            component={Link}
            to="/register"
            variant="contained"
            size="large"
            sx={{
              backgroundColor: "#ffffff",
              color: "primary.main",

              "&:hover": {
                backgroundColor: "#eeeeee",
              },
            }}
          >
            Get Started
          </Button>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

export default Landing;