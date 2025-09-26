import { cn } from "./ui/utils";
import { Badge } from "./ui/badge";

interface CafeNavProps {
  categories: Array<{ id: string; name: string }>;
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
  itemCounts: Record<string, number>;
}

export function CafeNav({ categories, activeCategory, onCategoryChange, itemCounts }: CafeNavProps) {
  return (
    <div className="bg-background border-b border-border/50 sticky top-0 z-40 backdrop-blur-sm bg-background/95">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex overflow-x-auto scrollbar-hide py-4 gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-full text-sm whitespace-nowrap transition-all duration-200 hover:scale-105",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <span>{category.name}</span>
              {category.id !== "all" && (
                <Badge 
                  variant="secondary" 
                  className={cn(
                    "text-xs h-5 w-5 rounded-full p-0 flex items-center justify-center",
                    activeCategory === category.id 
                      ? "bg-primary-foreground/20 text-primary-foreground" 
                      : "bg-background/80 text-muted-foreground"
                  )}
                >
                  {itemCounts[category.id] || 0}
                </Badge>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}