import { useState, useMemo } from "react";
import { CafeHero } from "./CafeHero";
import { CafeNav } from "./CafeNav";
import { CafeSection } from "./CafeSection";
import { Button } from "./ui/button";
import { Settings, Instagram, Facebook, Twitter } from "lucide-react";
import { CafeItem, cafeCategories } from "../data/cafeData";

interface CafePageProps {
  items: CafeItem[];
  onOpenAdmin: () => void;
}

export function CafePage({ items, onOpenAdmin }: CafePageProps) {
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

  const itemCounts = useMemo(() => {
    return cafeCategories.reduce((acc, category) => {
      if (category.id === "all") return acc;
      acc[category.id] = items.filter((item) => item.category === category.id).length;
      return acc;
    }, {} as Record<string, number>);
  }, [items]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50/50 to-amber-50/30">
      <CafeHero searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      
      {/* Admin Button */}
      <div className="fixed top-6 right-6 z-50">
        <Button
          onClick={onOpenAdmin}
          variant="outline"
          size="sm"
          className="bg-background/90 backdrop-blur-sm hover:bg-background shadow-lg"
        >
          <Settings className="h-4 w-4 mr-2" />
          Admin
        </Button>
      </div>
      
      <CafeNav
        categories={cafeCategories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        itemCounts={itemCounts}
      />
      
      <main className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        {activeCategory === "all" ? (
          <>
            {cafeCategories.slice(1).map((category) => (
              <CafeSection
                key={category.id}
                title={category.name}
                items={groupedItems[category.id] || []}
              />
            ))}
          </>
        ) : (
          <CafeSection
            title={cafeCategories.find(cat => cat.id === activeCategory)?.name || ""}
            items={groupedItems[activeCategory] || []}
            showTitle={false}
          />
        )}

        {filteredItems.length === 0 && (
          <div className="text-center py-20 space-y-4">
            <div className="w-24 h-24 mx-auto bg-muted/50 rounded-full flex items-center justify-center">
              <Settings className="h-8 w-8 text-muted-foreground" />
            </div>
            <div>
              <h3 className="mb-2">No items found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search or browse our categories
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-stone-900 text-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl text-white">Roast & Co.</h3>
              <p className="text-stone-400 leading-relaxed">
                Crafting exceptional coffee and food experiences in the heart of the city. 
                Join us for your daily dose of inspiration.
              </p>
              <div className="flex gap-4">
                <Button variant="ghost" size="sm" className="text-stone-400 hover:text-white">
                  <Instagram className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-stone-400 hover:text-white">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="sm" className="text-stone-400 hover:text-white">
                  <Twitter className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-white">Hours</h4>
              <div className="space-y-2 text-stone-400">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>6:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday - Sunday</span>
                  <span>7:00 AM - 9:00 PM</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-white">Contact</h4>
              <div className="space-y-2 text-stone-400">
                <p>Downtown Arts District</p>
                <p>123 Coffee Street</p>
                <p>(555) 234-5678</p>
                <p>hello@roastandco.com</p>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-stone-800 text-center text-stone-500">
            <p>© 2025 Roast & Co. All rights reserved. Made with ☕ and love.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}