import React, { useEffect, useState } from "react";
import axios from "axios";
import LivroTable from "../components/LivroTable";
import API_URL from "../config";
import { CircularProgress, Alert, Snackbar } from "@mui/material"; // <-- Importação do Snackbar

function LivroListPage() {
  const [livros, setLivros] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false); // <-- Novo estado para o Snackbar
  const [snackbarMessage, setSnackbarMessage] = useState(""); // <-- Novo estado para a mensagem

  useEffect(() => {
    carregarLivros();
  }, []);

  const carregarLivros = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(API_URL);
      setLivros(res.data);
    } catch (err) {
      console.error(err);
      setError("Erro ao carregar livros.");
    } finally {
      setLoading(false);
    }
  };

  const removerLivro = async (id, titulo) => {
    const confirmar = window.confirm(
      `Tem certeza que deseja excluir o livro "${titulo}"?`
    );
    if (!confirmar) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setLivros((prev) => prev.filter((livro) => livro.id !== id));

      // Lógica de sucesso do Snackbar
      setSnackbarMessage(`Livro "${titulo}" removido com sucesso!`);
      setOpenSnackbar(true);
    } catch (err) {
      console.error(err);
      alert("Erro ao remover livro!");
    }
  };

  // Função para fechar o Snackbar
  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
  };

  return (
    <div>
      {loading && <CircularProgress sx={{ mt: 2 }} />}
      {error && <Alert severity="error">{error}</Alert>}
      <LivroTable livros={livros} onDelete={removerLivro} />

      {/* Componente Snackbar para feedback */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={4000} // Fecha após 4 segundos
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }} // Posição
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity="success"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </div>
  );
}

export default LivroListPage;
