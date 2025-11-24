import { useState } from "react";
import { ShoppingCart, User, Menu, X } from "lucide-react";
import { Button } from "./ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { cart } = useCart(); // 🟢 Carrito real

  const handleLogout = () => {
    if (confirm("¿Seguro que deseas cerrar sesión?")) {
      localStorage.removeItem("auth");
      navigate("/login");
    }
  };

  return (
    <header className="bg-white shadow-sm border-b fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <div className="text-2xl text-green-600 font-bold cursor-pointer">
            <Link to="/inicio">🌱 AgroSupplies</Link>
          </div>

          {/* NAV DESKTOP */}
          <nav className="hidden md:flex space-x-8">
            <a href="#inicio" className="text-gray-700 hover:text-green-600">Inicio</a>
            <a href="#productos" className="text-gray-700 hover:text-green-600">Productos</a>
            <a href="#categorias" className="text-gray-700 hover:text-green-600">Categorías</a>
            <a href="#sobre-nosotros" className="text-gray-700 hover:text-green-600">Sobre Nosotros</a>
            <a href="#contacto" className="text-gray-700 hover:text-green-600">Contacto</a>
          </nav>

          {/* ACCIONES */}
          <div className="flex items-center space-x-3">

            {/* 🛒 CARRITO — SIEMPRE VISIBLE */}
            <Button
              variant="ghost"
              size="sm"
              className="relative flex"
              onClick={() => navigate("/carrito")}
            >
              <ShoppingCart className="w-5 h-5" />

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs rounded-full 
                  w-5 h-5 flex items-center justify-center animate-bounce">
                  {cart.length}
                </span>
              )}
            </Button>

            {/* 👤 USUARIO */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden md:flex items-center"
              onClick={handleLogout}
            >
              <User className="w-5 h-5" />
              <span className="ml-2 font-medium">Salir</span>
            </Button>

            {/* MENU MÓVIL */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>

          </div>
        </div>
      </div>

      {/* MENU MÓVIL */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-md p-4 space-y-4">
          <a href="#inicio" className="block text-gray-700">Inicio</a>
          <a href="#productos" className="block text-gray-700">Productos</a>
          <a href="#categorias" className="block text-gray-700">Categorías</a>
          <a href="#sobre-nosotros" className="block text-gray-700">Sobre Nosotros</a>
          <a href="#contacto" className="block text-gray-700">Contacto</a>

          <hr className="my-2" />

          {/* CERRAR SESIÓN MÓVIL */}
          <button
            onClick={handleLogout}
            className="w-full text-left text-red-600 font-semibold text-lg"
          >
            Cerrar sesión
          </button>
        </div>
      )}
    </header>
  );
}
