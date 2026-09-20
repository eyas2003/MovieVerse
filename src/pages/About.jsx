import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";

import MovieIcon from "@mui/icons-material/Movie";
import SearchIcon from "@mui/icons-material/Search";
import StarIcon from "@mui/icons-material/Star";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";

import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  const features = [
    {
      icon: <MovieIcon />,
      title: "Large Movie Collection",
      description:
        "Explore movies from different genres, years, and categories in one organized platform.",
    },
    {
      icon: <SearchIcon />,
      title: "Easy Discovery",
      description:
        "Search, filter, and sort movies easily to quickly find something you want to watch.",
    },
    {
      icon: <StarIcon />,
      title: "Ratings & Reviews",
      description:
        "Discover what users think about movies through ratings and reviews.",
    },
    {
      icon: <FavoriteIcon />,
      title: "Better Movie Experience",
      description:
        "MovieVerse is designed to make discovering and exploring movies simple and enjoyable.",
    },
  ];

  return (
    <>
      <Navbar />

      <Box
        sx={{
          minHeight: "100vh",
          backgroundColor: "background.default",
        }}
      >
        <Box
          sx={{
            position: "relative",
            minHeight: {
              xs: "55vh",
              md: "65vh",
            },
            display: "flex",
            alignItems: "center",
            overflow: "hidden",

            backgroundImage:
              "linear-gradient(90deg, rgba(11,15,25,0.97) 0%, rgba(11,15,25,0.82) 50%, rgba(11,15,25,0.55) 100%), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=85')",

            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Container maxWidth="lg">
            <Box
              sx={{
                maxWidth: "750px",
                py: {
                  xs: 8,
                  md: 10,
                },
              }}
            >
              <Typography
                color="primary"
                fontWeight={700}
                sx={{
                  letterSpacing: 2,
                  mb: 2,
                }}
              >
                ABOUT MOVIEVERSE
              </Typography>

              <Typography
                variant="h1"
                sx={{
                  fontSize: {
                    xs: "2.7rem",
                    sm: "4rem",
                    md: "5rem",
                  },
                  fontWeight: 900,
                  lineHeight: 1.05,
                  mb: 3,
                }}
              >
                Your World of
                <Box
                  component="span"
                  sx={{
                    display: "block",
                    color: "primary.main",
                  }}
                >
                  Movies
                </Box>
              </Typography>

              <Typography
                variant="h6"
                color="text.secondary"
                sx={{
                  maxWidth: "650px",
                  lineHeight: 1.8,
                  mb: 4,
                }}
              >
                MovieVerse is a modern movie discovery platform created to
                help users explore movies, discover new favorites, and enjoy
                a simple and organized movie experience.
              </Typography>

              <Button
                component={Link}
                to="/movies"
                variant="contained"
                size="large"
                startIcon={<PlayArrowIcon />}
                sx={{
                  px: 4,
                  py: 1.5,
                }}
              >
                Explore Movies
              </Button>
            </Box>
          </Container>
        </Box>

        <Container maxWidth="lg">
          <Box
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
                maxWidth: "800px",
                mx: "auto",
                mb: 7,
              }}
            >
              <Typography
                color="primary"
                fontWeight={700}
                sx={{
                  letterSpacing: 1,
                }}
              >
                WHO WE ARE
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
                About MovieVerse
              </Typography>

              <Typography
                color="text.secondary"
                sx={{
                  mt: 2,
                  lineHeight: 1.8,
                  fontSize: "1.05rem",
                }}
              >
                MovieVerse brings movies together in one simple and enjoyable
                platform. Users can browse available movies, search by title,
                filter by genre, sort the collection, and explore movie
                information in a clean interface.
              </Typography>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(2, 1fr)",
                },
                gap: 4,
                mb: 10,
              }}
            >
              <Card
                sx={{
                  height: "100%",
                  borderRadius: 4,
                  p: 2,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <MovieIcon
                    sx={{
                      fontSize: 50,
                      color: "primary.main",
                      mb: 2,
                    }}
                  />

                  <Typography
                    variant="h5"
                    fontWeight={800}
                    sx={{ mb: 2 }}
                  >
                    Our Mission
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{
                      lineHeight: 1.8,
                    }}
                  >
                    Our goal is to create a simple and modern platform where
                    movie lovers can discover content easily without dealing
                    with a complicated interface.
                  </Typography>
                </CardContent>
              </Card>

              <Card
                sx={{
                  height: "100%",
                  borderRadius: 4,
                  p: 2,
                  transition: "0.3s",
                  "&:hover": {
                    transform: "translateY(-6px)",
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <SearchIcon
                    sx={{
                      fontSize: 50,
                      color: "primary.main",
                      mb: 2,
                    }}
                  />

                  <Typography
                    variant="h5"
                    fontWeight={800}
                    sx={{ mb: 2 }}
                  >
                    Our Platform
                  </Typography>

                  <Typography
                    color="text.secondary"
                    sx={{
                      lineHeight: 1.8,
                    }}
                  >
                    MovieVerse provides organized movie browsing, search and
                    filtering tools, user accounts, communication with the
                    administration, and an administration dashboard for
                    managing platform content.
                  </Typography>
                </CardContent>
              </Card>
            </Box>

            <Box>
              <Box
                sx={{
                  textAlign: "center",
                  mb: 6,
                }}
              >
                <Typography
                  color="primary"
                  fontWeight={700}
                  sx={{
                    letterSpacing: 1,
                  }}
                >
                  WHAT WE OFFER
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
                  MovieVerse Features
                </Typography>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(4, 1fr)",
                  },
                  gap: 3,
                }}
              >
                {features.map((feature) => (
                  <Card
                    key={feature.title}
                    sx={{
                      height: "100%",
                      textAlign: "center",
                      borderRadius: 4,
                      transition: "0.3s",
                      "&:hover": {
                        transform: "translateY(-7px)",
                      },
                    }}
                  >
                    <CardContent
                      sx={{
                        p: 3,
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
                        variant="h6"
                        fontWeight={800}
                        sx={{
                          mb: 1.5,
                        }}
                      >
                        {feature.title}
                      </Typography>

                      <Typography
                        color="text.secondary"
                        sx={{
                          lineHeight: 1.7,
                        }}
                      >
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Box>
          </Box>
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
            <MovieIcon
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
              Ready to Explore?
            </Typography>

            <Typography
              sx={{
                mt: 2,
                mb: 4,
                opacity: 0.9,
                lineHeight: 1.7,
              }}
            >
              Discover movies, find your favorites, and enjoy the MovieVerse
              experience.
            </Typography>

            <Button
              component={Link}
              to="/movies"
              variant="contained"
              size="large"
              sx={{
                backgroundColor: "#ffffff",
                color: "primary.main",
                px: 4,
                "&:hover": {
                  backgroundColor: "#eeeeee",
                },
              }}
            >
              Browse Movies
            </Button>
          </Container>
        </Box>
      </Box>

      <Footer />
    </>
  );
}

export default About;