import { useState } from "react";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  category: string;
  originalPrice?: number;
  rating?: number;
  reviews?: number;
  isOnSale?: boolean;
}

export default function ProductCard({
  name,
  price,
  originalPrice,
  image,
  category,
  rating = 4.5,
  reviews = 10,
  isOnSale = false,
}: ProductCardProps) {
  
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddCart = () => {
    addToCart({ name, price, image, category });

    setAdded(true);
    setTimeout(() => setAdded(false), 700);
  };

  return (
    <Card className="group hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="relative overflow-hidden">

        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {isOnSale && (
          <Badge className="absolute top-2 left-2 bg-red-500 hover:bg-red-600">
            Oferta
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        <div className="text-sm text-muted-foreground mb-1">{category}</div>
        <h3 className="line-clamp-2 mb-2">{name}</h3>

        {/* ⭐ Calificación */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">({reviews})</span>
        </div>

        {/* 💲 Precio */}
        <div className="flex items-center gap-2">
          <span className="text-lg text-green-600">
            ${price.toLocaleString()}
          </span>

          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${originalPrice.toLocaleString()}
            </span>
          )}
        </div>
      </CardContent>

      {/* BOTÓN CARRITO */}
      <CardFooter className="p-4 pt-0">
        <Button
          onClick={handleAddCart}
          className={`w-full bg-green-600 hover:bg-green-700 transition-all duration-300
            ${added ? "scale-105 bg-green-700" : ""}
          `}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {added ? "¡Añadido!" : "Agregar al Carrito"}
        </Button>
      </CardFooter>
    </Card>
  );
}
