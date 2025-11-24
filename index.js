import express from "express";
import cors from "cors";
import { db } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());

// Registro
app.post("/registro", (req, res) => {
  const { nombre, correo, password } = req.body;

  db.query(
    "INSERT INTO usuarios (nombre, correo, password) VALUES (?, ?, ?)",
    [nombre, correo, password],
    (err) => {
      if (err) return res.status(500).json({ error: err });
      res.json({ message: "Usuario registrado" });
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { correo, password } = req.body;

  db.query(
    "SELECT * FROM usuarios WHERE correo = ? AND password = ?",
    [correo, password],
    (err, rows) => {
      if (rows.length === 0) return res.status(401).json({ error: "Credenciales incorrectas" });
      res.json({ message: "Login exitoso", user: rows[0] });
    }
  );
});

app.listen(3001, () => console.log("🚀 API corriendo en http://localhost:3001"));
