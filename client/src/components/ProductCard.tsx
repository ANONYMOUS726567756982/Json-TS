/**
 * ProductCard Component - RubiCafes
 * Design: Brutalismo Digital com Elegância Artesanal
 * - Cards com bordas irregulares
 * - Rotação sutil para quebrar a rigidez do grid
 * - Hover effects dramáticos
 */

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  index?: number;
  badge?: string;
}

export default function ProductCard({ 
  name, 
  description, 
  price, 
  image, 
  index = 0,
  badge 
}: ProductCardProps) {
  const rotation = index % 2 === 0 ? '-1deg' : '1deg';
  
  return (
    <Card 
      className="overflow-hidden border-4 border-primary hover:shadow-2xl transition-all duration-300 group torn-edge slide-diagonal"
      style={{
        transform: `rotate(${rotation})`,
        animationDelay: `${index * 100}ms`
      }}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        {badge && (
          <div className="absolute top-4 right-4 z-10 bg-accent text-accent-foreground font-accent text-sm px-3 py-1">
            {badge}
          </div>
        )}
        <img 
          src={image} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <CardContent className="p-6 bg-card">
        <h3 className="font-display text-xl font-bold text-foreground mb-2 line-clamp-2">
          {name}
        </h3>
        <p className="font-body text-sm text-muted-foreground mb-4 line-clamp-2">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-accent text-2xl text-primary">
            {price}
          </span>
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-accent hover-shake">
            <ShoppingCart className="w-4 h-4 mr-2" />
            COMPRAR
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
