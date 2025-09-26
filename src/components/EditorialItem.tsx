import { ImageWithFallback } from "./figma/ImageWithFallback";
import { CafeItem } from "../data/cafeData";
import { Badge } from "./ui/badge";
import { Leaf, Award, Zap } from "lucide-react";

interface EditorialItemProps {
  item: CafeItem;
  layout?: 'large' | 'medium' | 'small';
  featured?: boolean;
}

export function EditorialItem({ item, layout = 'medium', featured = false }: EditorialItemProps) {
  const sizeClasses = {
    large: "lg:col-span-2 lg:row-span-2",
    medium: "lg:col-span-1 lg:row-span-1", 
    small: "lg:col-span-1 lg:row-span-1"
  };

  const imageClasses = {
    large: "h-96 lg:h-full",
    medium: "h-64 lg:h-48",
    small: "h-48 lg:h-32"
  };

  const textClasses = {
    large: "p-8 lg:p-12",
    medium: "p-6 lg:p-8",
    small: "p-4 lg:p-6"
  };

  return (
    <article className={`group relative bg-white overflow-hidden ${sizeClasses[layout]} ${featured ? 'border-2 border-gray-900' : 'border border-gray-200'}`}>
      <div className={`relative overflow-hidden ${imageClasses[layout]}`}>
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {featured && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-black text-white text-xs tracking-wide uppercase">
              Featured
            </Badge>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent h-20" />
      </div>
      
      <div className={textClasses[layout]}>
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <p className="text-xs tracking-widest uppercase text-gray-500">
                {item.category.replace(/([A-Z])/g, ' $1').trim()}
              </p>
              <h3 className={`font-serif leading-tight group-hover:text-gray-600 transition-colors ${
                layout === 'large' ? 'text-2xl lg:text-3xl' : 
                layout === 'medium' ? 'text-xl lg:text-2xl' : 
                'text-lg'
              }`}>
                {item.name}
              </h3>
            </div>
            <span className={`font-medium ${
              layout === 'large' ? 'text-xl' : 'text-lg'
            }`}>
              ${item.price.toFixed(2)}
            </span>
          </div>
          
          <p className={`text-gray-600 leading-relaxed ${
            layout === 'large' ? 'text-base lg:text-lg' :
            layout === 'small' ? 'text-sm' : 'text-base'
          }`}>
            {item.description}
          </p>
          
          {(item.isVegan || item.isGlutenFree || item.isOrganic || item.caffeine) && (
            <div className="flex flex-wrap gap-2 pt-2">
              {item.isVegan && (
                <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                  <Leaf className="h-3 w-3 mr-1" />
                  Vegan
                </Badge>
              )}
              {item.isGlutenFree && (
                <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                  GF
                </Badge>
              )}
              {item.isOrganic && (
                <Badge variant="outline" className="text-xs bg-amber-50 text-amber-700 border-amber-200">
                  <Award className="h-3 w-3 mr-1" />
                  Organic
                </Badge>
              )}
              {item.caffeine && item.caffeine !== 'none' && (
                <Badge variant="outline" className="text-xs bg-orange-50 text-orange-700 border-orange-200">
                  <Zap className="h-3 w-3 mr-1" />
                  {item.caffeine}
                </Badge>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}