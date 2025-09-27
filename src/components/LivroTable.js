import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Paper,
  Typography,
  Avatar, // Mantido para exibir a imagem
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

function LivroTable({ livros, onDelete }) {
  if (!Array.isArray(livros) || livros.length === 0) {
    return (
      <Paper elevation={2} sx={{ p: 3, mt: 3 }}>
        <Typography variant="body1" align="center">
          📭 Nenhum livro cadastrado ainda.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper elevation={3} sx={{ mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Capa</TableCell> {/* COLUNA DA CAPA */}
            <TableCell>Título</TableCell>
            <TableCell>Autor</TableCell>
            <TableCell>Preço (R$)</TableCell>
            <TableCell>Descrição</TableCell>
            <TableCell align="center">Ações</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {livros.map((livro) => (
            <TableRow key={livro.id}>
              <TableCell>{livro.id}</TableCell>

              <TableCell>
                {/* Exibição da Capa usando Avatar */}
                {livro.capaUrl ? (
                  <Avatar
                    src={livro.capaUrl}
                    alt={`Capa de ${livro.titulo}`}
                    variant="square"
                    sx={{ width: 40, height: 60 }}
                  />
                ) : (
                  <Typography variant="caption">Sem capa</Typography>
                )}
              </TableCell>

              <TableCell>{livro.titulo}</TableCell>
              <TableCell>{livro.autor}</TableCell>
              <TableCell>
                {Number(livro.preco).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </TableCell>
              <TableCell>{livro.descricao}</TableCell>
              <TableCell align="center">
                {/* APENAS O BOTÃO DE EXCLUSÃO */}
                <IconButton
                  color="error"
                  onClick={() => onDelete(livro.id, livro.titulo)}
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}

export default LivroTable;
