import { cn } from "./ui/utils";

interface MenuSidebarProps {
  categories: Array<{ id: string; name: string }>;
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
  className?: string;
}

export function MenuSidebar({ 
  categories, 
  activeCategory, 
  onCategoryChange, 
  className 
}: MenuSidebarProps) {
  return (
    <div className={cn("w-64 bg-muted/30 border-r border-border", className)}>
      <div className="sticky top-0 p-6">
        <h3 className="mb-6 text-muted-foreground tracking-wide uppercase text-sm">
          Menu Categories
        </h3>
        <nav className="space-y-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={cn(
                "w-full text-left px-4 py-3 rounded-lg transition-all duration-200 hover:bg-accent",
                activeCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "text-foreground hover:text-foreground/80"
              )}
            >
              {category.name}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}