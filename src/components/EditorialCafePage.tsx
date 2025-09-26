import { useState, useMemo } from "react";
import { EditorialHeader } from "./EditorialHeader";
import { HeroMagazine } from "./HeroMagazine";
import { CategoryTabs } from "./CategoryTabs";
import { EditorialGrid } from "./EditorialGrid";
import { EditorialStory } from "./EditorialStory";
import { EditorialFooter } from "./EditorialFooter";
import { CafeItem, cafeCategories } from "../data/cafeData";

interface EditorialCafePageProps {
  items: CafeItem[];
  onOpenAdmin: () => void;
}

export function EditorialCafePage({ items, onOpenAdmin }: EditorialCafePageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = useMemo(() => {
    let filtered = items;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (activeCategory !== "all") {
      filtered = filtered.filter((item) => item.category === activeCategory);
    }

    return filtered;
  }, [items, searchTerm, activeCategory]);

  const groupedItems = useMemo(() => {
    const groups = cafeCategories.reduce((acc, category) => {
      if (category.id === "all") return acc;
      acc[category.id] = filteredItems.filter((item) => item.category === category.id);
      return acc;
    }, {} as Record<string, typeof items>);
    return groups;
  }, [filteredItems]);

  return (
    <div className="min-h-screen bg-white">
      <EditorialHeader
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onOpenAdmin={onOpenAdmin}
      />
      
      <main>
        <HeroMagazine />
        
        <CategoryTabs
          categories={cafeCategories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        
        {/* Quick menu preview */}
        <div className="bg-gray-50 py-8">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm tracking-wide uppercase text-gray-500 mb-2">Browse Our Menu</p>
            <div className="flex justify-center space-x-8 text-sm">
              <span className="text-gray-700">18 Coffee & Espresso</span>
              <span className="text-gray-700">12 Fresh Food Items</span>
              <span className="text-gray-700">8 Artisan Pastries</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white">
          {activeCategory === "all" ? (
            <>
              {cafeCategories.slice(1).map((category) => (
                <EditorialGrid
                  key={category.id}
                  title={category.name}
                  items={groupedItems[category.id] || []}
                />
              ))}
            </>
          ) : (
            <EditorialGrid
              title={cafeCategories.find(cat => cat.id === activeCategory)?.name || ""}
              items={groupedItems[activeCategory] || []}
            />
          )}

          {filteredItems.length === 0 && (
            <section className="py-24 text-center">
              <div className="max-w-2xl mx-auto px-6">
                <h3 className="text-2xl font-serif mb-4">No items found</h3>
                <p className="text-gray-600">
                  We couldn't find any items matching your search. 
                  Try adjusting your filters or browse our categories.
                </p>
              </div>
            </section>
          )}
        </div>
        
        <EditorialStory />
      </main>
      
      <EditorialFooter />
    </div>
  );
}