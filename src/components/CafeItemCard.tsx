import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CafeItem } from "../data/cafeData";
import { Leaf, Award, Zap } from "lucide-react";

interface CafeItemCardProps {
  item: CafeItem;
}

export function CafeItemCard({ item }: CafeItemCardProps) {
  const getCaffeineColor = (level?: string) => {
    switch (level) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'light': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'none': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCaffeineLabel = (level?: string) => {
    switch (level) {
      case 'high': return 'High Caffeine';
      case 'medium': return 'Medium Caffeine';
      case 'light': return 'Light Caffeine';
      case 'none': return 'Caffeine Free';
      default: return '';
    }
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm">
      <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <CardContent className="p-6 space-y-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <h3 className="group-hover:text-primary transition-colors duration-200 leading-tight">
              {item.name}
            </h3>
            <span className="text-xl text-primary shrink-0">
              ${item.price.toFixed(2)}
            </span>
          </div>
          
          <p className="text-muted-foreground text-sm leading-relaxed">
            {item.description}
          </p>
        </div>
        
        {(item.isVegan || item.isGlutenFree || item.isOrganic || item.caffeine) && (
          <div className="flex flex-wrap gap-2">
            {item.isVegan && (
              <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                <Leaf className="h-3 w-3 mr-1" />
                Vegan
              </Badge>
            )}
            {item.isGlutenFree && (
              <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                Gluten Free
              </Badge>
            )}
            {item.isOrganic && (
              <Badge variant="outline" className="text-xs bg-emerald-50 text-emerald-700 border-emerald-200">
                <Award className="h-3 w-3 mr-1" />
                Organic
              </Badge>
            )}
            {item.caffeine && (
              <Badge variant="outline" className={`text-xs ${getCaffeineColor(item.caffeine)}`}>
                <Zap className="h-3 w-3 mr-1" />
                {getCaffeineLabel(item.caffeine)}
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}