import React, { useState } from "react";
import { TextField, Button, Box, Paper, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import API_URL from "../config";

function LivroForm() {
  const [titulo, setTitulo] = useState("");
  const [autor, setAutor] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [capaUrl, setCapaUrl] = useState(""); // Estado para a URL da capa
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titulo || !autor) {
      alert("Título e Autor são obrigatórios!");
      return;
    }

    try {
      await axios.post(API_URL, {
        titulo,
        autor,
        preco: Number(preco) || 0,
        descricao,
        capaUrl, // Envia a URL da capa para a API
      });
      navigate("/livros");
    } catch (err) {
      console.error(err);
      alert("Erro ao adicionar livro!");
    }

    setTitulo("");
    setAutor("");
    setPreco("");
    setDescricao("");
    setCapaUrl("");
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 5,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          maxWidth: 400,
          width: "100%",
        }}
      >
        <Typography variant="h6" align="center" gutterBottom>
          Adicionar Livro
        </Typography>
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextField
            label="Título *"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            required
          />
          <TextField
            label="Autor *"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            required
          />
          <TextField
            label="Preço"
            type="number"
            inputProps={{ step: "0.01", min: "0" }}
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
          />
          <TextField
            label="URL da Capa"
            value={capaUrl}
            onChange={(e) => setCapaUrl(e.target.value)}
          />
          <TextField
            label="Descrição"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
          <Button type="submit" variant="contained" color="success">
            ADICIONAR
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}

export default LivroForm;
