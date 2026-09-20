import { Box, Typography } from "@mui/material";
import MovieIcon from "@mui/icons-material/Movie";

function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "#111827",
        color: "white",
        textAlign: "center",
        padding: 3,
        marginTop: 5,
      }}
    >
      <MovieIcon sx={{ color: "#e50914", fontSize: 35 }} />

      <Typography variant="h6" sx={{ fontWeight: "bold" }}>
        MovieVerse
      </Typography>

      <Typography variant="body2" sx={{ color: "#9ca3af", mt: 1 }}>
        Your Ultimate Movie Experience
      </Typography>

      <Typography variant="body2" sx={{ mt: 2 }}>
        © 2026 MovieVerse. All Rights Reserved.
      </Typography>
    </Box>
  );
}

export default Footer;