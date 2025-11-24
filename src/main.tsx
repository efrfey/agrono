import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import App from "./App";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Carrito from "./pages/Carrito";

import { CartProvider } from "./context/CartContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CartProvider>
      <BrowserRouter>
        <Routes>

          {/* Página por defecto → login */}
          <Route path="/" element={<Navigate to="/login" />} />

          {/* Login y registro */}
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          {/* Página principal */}
          <Route path="/inicio" element={<App />} />

          {/* Carrito */}
          <Route path="/carrito" element={<Carrito />} />

          {/* Redirección por defecto */}
          <Route path="*" element={<Navigate to="/login" />} />

        </Routes>
      </BrowserRouter>
    </CartProvider>
  </React.StrictMode>
);
