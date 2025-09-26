import { cn } from "./ui/utils";

interface CategoryTabsProps {
  categories: Array<{ id: string; name: string }>;
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

export function CategoryTabs({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) {
  return (
    <div className="bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex overflow-x-auto scrollbar-hide py-6">
          <div className="flex space-x-8 min-w-max">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => onCategoryChange(category.id)}
                className={cn(
                  "relative text-sm tracking-wide uppercase transition-colors whitespace-nowrap pb-2",
                  activeCategory === category.id
                    ? "text-black"
                    : "text-gray-500 hover:text-gray-700"
                )}
              >
                {category.name}
                {activeCategory === category.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-black" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}