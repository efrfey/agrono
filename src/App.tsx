import { useState } from "react";

import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import CategoryCard from "./components/CategoryCard";
import Footer from "./components/Footer";
import { Button } from "./components/ui/button";
import { Leaf, Droplets, Hammer, Shield, Sprout } from "lucide-react";

// 🟢 TIPADO PARA EVITAR ERRORES EN "key" Y EN LOS PRODUCTOS
interface Product {
  name: string;
  price: number;
  image: string;
  category: string;
}

export default function App() {
  // 🟢 Estado para categoría seleccionada
const [selectedCategory, setSelectedCategory] = useState(null as string | null);




const categories = [
  { name: "Fertilizantes", image: "https://tse4.mm.bing.net/th/id/OIP.3XOhSlJpP1Et4_qSZ8LYhwHaEK?pid=Api&P=0&h=180", productCount: 156, icon: <Leaf className="w-8 h-8" /> },
  { name: "Semillas", image: "https://images.unsplash.com/photo-1658992004251-78399f66f6f4?auto=format&fit=crop&w=800&q=80", productCount: 89, icon: <Sprout className="w-8 h-8" /> },
  { name: "Herramientas", image: "https://images.unsplash.com/photo-1690986469727-1ed8bcdf6384?auto=format&fit=crop&w=800&q=80", productCount: 234, icon: <Hammer className="w-8 h-8" /> },
  { name: "Riego", image: "https://images.unsplash.com/photo-1675851778840-753170c0dbf6?auto=format&fit=crop&w=800&q=80", productCount: 67, icon: <Droplets className="w-8 h-8" /> },
  { name: "Pesticidas", image: "https://images.unsplash.com/photo-1666673196708-76aa22ce65ab?auto=format&fit=crop&w=800&q=80", productCount: 45, icon: <Shield className="w-8 h-8" /> }
];


  // 🟢 TIPADO EN EL ARRAY DE PRODUCTOS
  const featuredProducts: Product[] = [
    // 🌿 FERTILIZANTES
    { name: "Fertilizante NPK 20-20-20 Premium", price: 25000, category: "Fertilizantes", image: "https://images.unsplash.com/photo-1666987571351-737b29874697?auto=format&fit=crop&w=800&q=80" },
    { name: "Fertilizante Orgánico EcoGrow", price: 18000, category: "Fertilizantes", image: "https://images.unsplash.com/photo-1623836555111-d7b742b47cb4?auto=format&fit=crop&w=800&q=80" },
    { name: "Fertilizante de Liberación Lenta AgroMax", price: 29000, category: "Fertilizantes", image: "https://images.unsplash.com/photo-1615397349754-f4f2d5c81273?auto=format&fit=crop&w=800&q=80" },
    { name: "Fertilizante Líquido BioGreen", price: 31000, category: "Fertilizantes", image: "https://images.unsplash.com/photo-1581092334420-6c48afc9fba3?auto=format&fit=crop&w=800&q=80" },

    // 🌱 SEMILLAS
    { name: "Semillas de Maíz Híbrido DK7508", price: 45000, category: "Semillas", image: "https://images.unsplash.com/photo-1658992004251-78399f66f6f4?auto=format&fit=crop&w=800&q=80" },
    { name: "Semillas de Tomate Cherry Premium", price: 22000, category: "Semillas", image: "https://images.unsplash.com/photo-1615486363605-f6a98b8e1ef9?auto=format&fit=crop&w=800&q=80" },
    { name: "Semillas de Lechuga Crespa", price: 15000, category: "Semillas", image: "https://images.unsplash.com/photo-1582515073490-39981397c445?auto=format&fit=crop&w=800&q=80" },
    { name: "Semillas de Girasol Gigante", price: 20000, category: "Semillas", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80" },

    // 🔧 HERRAMIENTAS
    { name: "Kit de Herramientas Básicas", price: 35000, category: "Herramientas", image: "https://images.unsplash.com/photo-1690986469727-1ed8bcdf6384?auto=format&fit=crop&w=800&q=80" },
    { name: "Pala de Acero Inoxidable", price: 27000, category: "Herramientas", image: "https://images.unsplash.com/photo-1581090700227-1a6b61b511b6?auto=format&fit=crop&w=800&q=80" },
    { name: "Tijeras de Poda Profesional", price: 24000, category: "Herramientas", image: "https://images.unsplash.com/photo-1602030638411-7b7c69a5f3ea?auto=format&fit=crop&w=800&q=80" },
    { name: "Guantes de Jardinería Antideslizantes", price: 12000, category: "Herramientas", image: "https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=800&q=80" },

    // 💧 RIEGO
    { name: "Sistema de Riego por Goteo 100m", price: 85000, category: "Riego", image: "https://images.unsplash.com/photo-1675851778840-753170c0dbf6?auto=format&fit=crop&w=800&q=80" },
    { name: "Aspersor de Presión Ajustable", price: 35000, category: "Riego", image: "https://images.unsplash.com/photo-1566219922841-3f57bead1e8a?auto=format&fit=crop&w=800&q=80" },
    { name: "Manguera Reforzada 30m", price: 42000, category: "Riego", image: "https://images.unsplash.com/photo-1615485739325-f4b5a84ff629?auto=format&fit=crop&w=800&q=80" },
    { name: "Programador de Riego Digital", price: 69000, category: "Riego", image: "https://images.unsplash.com/photo-1600251426460-9c1e501fd44c?auto=format&fit=crop&w=800&q=80" },

    // 🛡️ PESTICIDAS
    { name: "Pesticida Orgánico BioProtect", price: 40000, category: "Pesticidas", image: "https://images.unsplash.com/photo-1666673196708-76aa22ce65ab?auto=format&fit=crop&w=800&q=80" },
    { name: "Insecticida Natural AgroKill", price: 38000, category: "Pesticidas", image: "https://images.unsplash.com/photo-1589884478398-bb5e05cf3f47?auto=format&fit=crop&w=800&q=80" },
    { name: "Herbicida Selectivo GreenStop", price: 42000, category: "Pesticidas", image: "https://images.unsplash.com/photo-1618336753979-92e87a4bfa3f?auto=format&fit=crop&w=800&q=80" },
    { name: "Fungicida Biológico SafeCrop", price: 36000, category: "Pesticidas", image: "https://images.unsplash.com/photo-1589571894960-20bbe2828d0a?auto=format&fit=crop&w=800&q=80" }
  ];

  // 🟢 Filtrar productos según la categoría seleccionada
  const filteredProducts = selectedCategory
    ? featuredProducts.filter((p) => p.category === selectedCategory)
    : featuredProducts;

  // 🟢 Función al hacer clic en una categoría
  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategory(categoryName);
    window.scrollTo({ top: 800, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Categorías */}
      <section id="categorias" className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl mb-4 text-center">Nuestras Categorías</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((category) => (
              <div
                key={category.name}
                onClick={() => handleCategoryClick(category.name)}
                className="cursor-pointer transition-transform hover:scale-105"
              >
                <CategoryCard {...category} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Productos */}
      <section id="productos" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl mb-4">
              {selectedCategory ? `Productos de ${selectedCategory}` : "Productos Destacados"}
            </h2>

            {selectedCategory && (
              <Button onClick={() => setSelectedCategory(null)} variant="outline" className="mt-4">
                Ver Todas las Categorías
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
  <ProductCard key={index} {...product} />
))}

           
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
