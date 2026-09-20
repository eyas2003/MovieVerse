import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",

    primary: {
      main: "#e50914",
      light: "#ff3b45",
      dark: "#b20710",
      contrastText: "#ffffff",
    },

    secondary: {
      main: "#f5c518",
      contrastText: "#000000",
    },

    background: {
      default: "#0b0f19",
      paper: "#151a26",
    },

    text: {
      primary: "#ffffff",
      secondary: "#b8bec9",
    },
  },

  typography: {
    fontFamily: "Arial, sans-serif",

    h1: {
      fontWeight: 800,
    },

    h2: {
      fontWeight: 800,
    },

    h3: {
      fontWeight: 700,
    },

    h4: {
      fontWeight: 700,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "10px 20px",
        },
      },
    },

    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#151a26",
          borderRadius: 12,
        },
      },
    },

    MuiTextField: {
      defaultProps: {
        variant: "outlined",
      },
    },
  },
});

export default theme;