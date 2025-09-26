import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { MenuItem } from "./MenuCard";

interface MenuListItemProps {
  item: MenuItem;
}

export function MenuListItem({ item }: MenuListItemProps) {
  return (
    <div className="group">
      <div className="flex gap-6 py-6">
        <div className="flex-shrink-0 w-32 h-24 rounded-lg overflow-hidden">
          <ImageWithFallback
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-2">
            <h3 className="group-hover:text-primary transition-colors duration-200">
              {item.name}
            </h3>
            <span className="text-2xl text-primary ml-4 shrink-0">
              ${item.price.toFixed(2)}
            </span>
          </div>
          
          <p className="text-muted-foreground mb-3 leading-relaxed">
            {item.description}
          </p>
          
          {(item.isVegetarian || item.isGlutenFree || item.isSpicy) && (
            <div className="flex gap-2">
              {item.isVegetarian && (
                <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                  Vegetarian
                </Badge>
              )}
              {item.isGlutenFree && (
                <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                  Gluten Free
                </Badge>
              )}
              {item.isSpicy && (
                <Badge variant="outline" className="text-xs bg-red-50 text-red-700 border-red-200">
                  Spicy
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>
      <Separator className="opacity-30" />
    </div>
  );
}