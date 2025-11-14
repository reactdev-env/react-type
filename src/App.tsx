import { ThemeProvider, createTheme } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import { Typography, Box, Link } from "@mui/material"
import Navbar from "./components/Navbar"
import { Container } from "@mui/material"
import ProductTable from "./components/ProductTable"





const theme = createTheme(
  {
    palette: {
      primary: {
        main: "#1976d2",
      },
      secondary: {
        main: "#dc004e",
      },
      background: {
        default: "#f5f5f5",
      },
    },
    typography: {
      fontFamily: "Roboto, Arial, sans-serif",
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: "none",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            transition: "box-shadow 0.3s ease-in-out",
            "&:hover": {
              boxShadow: "0 6px 12px rgba(0, 0, 0, 0.15)",
            },
          },
        },
      },
    },
  }
)


const links = [
  { name: "Anode", href: "#anode" },
  { name: "Cathode", href: "#cathode" },
  { name: "Kryptonium", href: "#kryptonium" },
  { name: "Vibranium", href: "#vibranium" },
  { name: "Edward Tony", href: "#edward-tony" },
]

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />


      <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <Box sx={{ display: "flex", flex: 1 }}>
          <Box
            sx={{
              width: "200px",
              backgroundColor: theme.palette.grey[100],
              padding: 2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                color="primary"
                underline="none"
                sx={{
                  display: "block",
                  padding: "4px 0",
                  "&:not(:last-child)": {
                    borderBottom: `1px solid ${theme.palette.divider}`,
                  },
                }}
              >
                {link.name}
              </Link>
            ))}
          </Box>

          <Container maxWidth="lg" sx={{ mt: 8, mb: 15, mr: 35, }}>
            <ProductTable />
          </Container>
        </Box>
        <Box component="footer" sx={{ py: 2, px: 2, mt: "auto", backgroundColor: theme.palette.grey[200] }}>
          <Typography variant="body2" color="text.secondary" align="center">
            © {new Date().getFullYear()} My Company. All rights reserved.
          </Typography>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default App

