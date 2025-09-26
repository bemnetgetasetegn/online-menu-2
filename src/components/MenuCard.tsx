import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
  isSpicy?: boolean;
}

interface MenuCardProps {
  item: MenuItem;
}

export function MenuCard({ item }: MenuCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
      <div className="aspect-video relative overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="object-cover w-full h-full hover:scale-105 transition-transform duration-200"
        />
        <div className="absolute top-3 right-3 flex gap-1">
          {item.isVegetarian && (
            <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
              V
            </Badge>
          )}
          {item.isGlutenFree && (
            <Badge variant="secondary" className="bg-blue-100 text-blue-800 text-xs">
              GF
            </Badge>
          )}
          {item.isSpicy && (
            <Badge variant="secondary" className="bg-red-100 text-red-800 text-xs">
              🌶️
            </Badge>
          )}
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="leading-tight">{item.name}</h3>
          <span className="text-primary shrink-0 ml-2">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed">
          {item.description}
        </p>
      </CardContent>
    </Card>
  );
}