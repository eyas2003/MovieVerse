import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
} from "@mui/material";

import MovieIcon from "@mui/icons-material/Movie";
import PeopleIcon from "@mui/icons-material/People";
import MessageIcon from "@mui/icons-material/Message";
import StarIcon from "@mui/icons-material/Star";

import { useUser } from "../context/UserContext";

import AdminSidebar from "../components/AdminSidebar";

function AdminDashboard() {
  const { user } = useUser();

  const users =
    JSON.parse(localStorage.getItem("movieVerseUsers")) || [];

  const movies =
    JSON.parse(localStorage.getItem("movieVerseMovies")) || [];

  const messages =
    JSON.parse(localStorage.getItem("movieVerseMessages")) || [];

  const reviews =
    JSON.parse(localStorage.getItem("movieVerseReviews")) || [];

  const statistics = [
    {
      title: "Total Movies",
      value: movies.length,
      icon: <MovieIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Total Users",
      value: users.length,
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Messages",
      value: messages.length,
      icon: <MessageIcon sx={{ fontSize: 40 }} />,
    },
    {
      title: "Reviews",
      value: reviews.length,
      icon: <StarIcon sx={{ fontSize: 40 }} />,
    },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        width: "100%",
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
          minHeight: "100vh",
          backgroundColor: "background.default",
          py: 5,
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ mb: 5 }}>
            <Typography
              variant="h3"
              fontWeight={800}
            >
              Admin Dashboard 👑
            </Typography>

            <Typography
              color="text.secondary"
              sx={{ mt: 1 }}
            >
              Welcome back, {user?.name || "Admin"}
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {statistics.map((item) => (
              <Grid
                item
                xs={12}
                sm={6}
                md={3}
                key={item.title}
              >
                <Card
                  sx={{
                    borderRadius: 3,
                    height: "100%",
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <Box>
                        <Typography color="text.secondary">
                          {item.title}
                        </Typography>

                        <Typography
                          variant="h4"
                          fontWeight={800}
                          sx={{ mt: 1 }}
                        >
                          {item.value}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          color: "primary.main",
                        }}
                      >
                        {item.icon}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Card
            sx={{
              mt: 5,
              borderRadius: 3,
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Typography
                variant="h5"
                fontWeight={700}
              >
                Welcome to MovieVerse Management 🎬
              </Typography>

              <Typography
                color="text.secondary"
                sx={{ mt: 1 }}
              >
                Manage movies, users, messages, and reviews from one place.
              </Typography>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </Box>
  );
}

export default AdminDashboard;