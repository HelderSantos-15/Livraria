import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Container, Typography, Button, Box } from "@mui/material";
import LivroForm from "./components/LivroForm";
import LivroListPage from "./pages/LivroListPage";

function App() {
  return (
    <Router>
      <Container
        maxWidth="md"
        sx={{
          pt: 4,
          pb: 4,
        }}
      >
        <Box
          sx={{
            mb: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" gutterBottom>
            📚 Biblioteca Virtual
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button component={Link} to="/" variant="contained">
              ADICIONAR LIVRO
            </Button>
            <Button component={Link} to="/livros" variant="outlined">
              LISTA DE LIVROS
            </Button>
          </Box>
        </Box>

        <Routes>
          <Route path="/" element={<LivroForm />} />
          <Route path="/livros" element={<LivroListPage />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
