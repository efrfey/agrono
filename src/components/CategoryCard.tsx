import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CategoryCardProps {
  name: string;
  image: string;
  productCount: number;
  icon: React.ReactNode;
}

export default function CategoryCard({ name, image, productCount, icon }: CategoryCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer overflow-hidden">
      <div className="relative">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <div className="mb-2 opacity-90">
            {icon}
          </div>
          <h3 className="text-center mb-1">{name}</h3>
          <p className="text-sm opacity-90">{productCount} productos</p>
        </div>
      </div>
    </Card>
  );
}