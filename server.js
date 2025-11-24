const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// BASE DE DATOS TEMPORAL
let usuarios = [];

// Registro
app.post("/registro", (req, res) => {
  const { nombre, correo, password } = req.body;

  if (usuarios.find((u) => u.correo === correo)) {
    return res.json({ error: "El correo ya está registrado" });
  }

  usuarios.push({ nombre, correo, password });
  res.json({ mensaje: "Usuario registrado" });
});

// Login
app.post("/login", (req, res) => {
  const { correo, password } = req.body;

  const user = usuarios.find(
    (u) => u.correo === correo && u.password === password
  );

  if (!user) {
    return res.json({ error: "Credenciales incorrectas" });
  }

  res.json({ mensaje: "Login exitoso" });
});

// Servidor
app.listen(3001, () => {
  console.log("✅ Servidor corriendo en http://localhost:3001");
});
