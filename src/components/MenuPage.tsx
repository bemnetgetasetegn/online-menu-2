import { useState, useMemo } from "react";
import { MenuHero } from "./MenuHero";
import { MenuSidebar } from "./MenuSidebar";
import { MenuList } from "./MenuList";
import { Button } from "./ui/button";
import { Settings } from "lucide-react";
import { MenuItem } from "./MenuCard";
import { menuCategories } from "../data/menuData";

interface MenuPageProps {
  items: MenuItem[];
  onOpenAdmin: () => void;
}

export function MenuPage({ items, onOpenAdmin }: MenuPageProps) {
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
    const groups = menuCategories.reduce((acc, category) => {
      if (category.id === "all") return acc;
      acc[category.id] = filteredItems.filter((item) => item.category === category.id);
      return acc;
    }, {} as Record<string, typeof items>);
    return groups;
  }, [filteredItems]);

  return (
    <div className="min-h-screen bg-background">
      <MenuHero searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      
      {/* Admin Button */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          onClick={onOpenAdmin}
          variant="outline"
          size="sm"
          className="bg-background/80 backdrop-blur-sm hover:bg-background"
        >
          <Settings className="h-4 w-4 mr-2" />
          Admin
        </Button>
      </div>
      
      <div className="flex">
        <MenuSidebar
          categories={menuCategories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          className="hidden lg:block"
        />
        
        <main className="flex-1">
          {/* Mobile category selector */}
          <div className="lg:hidden px-4 py-6 border-b border-border">
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="w-full p-3 border border-border rounded-lg bg-background"
            >
              {menuCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div className="px-4 lg:px-12 py-12">
            {activeCategory === "all" ? (
              <div className="space-y-16">
                {menuCategories.slice(1).map((category) => (
                  <MenuList
                    key={category.id}
                    title={category.name}
                    items={groupedItems[category.id] || []}
                  />
                ))}
              </div>
            ) : (
              <MenuList
                title={menuCategories.find(cat => cat.id === activeCategory)?.name || ""}
                items={groupedItems[activeCategory] || []}
              />
            )}

            {filteredItems.length === 0 && (
              <div className="text-center py-20">
                <h3 className="mb-2">No dishes found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search or browse our categories
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      <footer className="bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl mb-4 text-primary-foreground">Lumière Restaurant</h2>
          <p className="mb-6 text-primary-foreground/80">
            Experience the pinnacle of fine dining in an atmosphere of elegance and sophistication
          </p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center text-sm text-primary-foreground/70">
            <div>
              <strong className="text-primary-foreground">Reservations:</strong> (555) 987-6543
            </div>
            <div>
              <strong className="text-primary-foreground">Hours:</strong> Tuesday - Sunday, 5:00 PM - 11:00 PM
            </div>
            <div>
              <strong className="text-primary-foreground">Address:</strong> 456 Gourmet Lane, Downtown District
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-primary-foreground/60">
            © 2025 Lumière Restaurant. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}