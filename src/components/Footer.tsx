import { Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="text-2xl text-green-400 mb-4">
              🌱 AgroSupplies
            </div>
            <p className="text-gray-300 mb-4">
              Tu socio confiable en insumos agrícolas. Ofrecemos productos de calidad 
              para maximizar el rendimiento de tus cultivos.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-green-400 cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-green-400 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-green-400 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Productos</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Categorías</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Ofertas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Sobre Nosotros</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-4">Categorías</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Fertilizantes</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Semillas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Herramientas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Pesticidas</a></li>
              <li><a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Riego</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-green-400" />
                <span className="text-gray-300">+54 11 1234-5678</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-green-400" />
                <span className="text-gray-300">info@agrosupplies.com</span>
              </div>
              <div className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-green-400 mt-1" />
                <span className="text-gray-300">
                  Av. Corrientes 1234<br />
                  Buenos Aires, Argentina
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 AgroSupplies. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}