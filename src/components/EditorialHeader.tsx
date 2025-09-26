import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface EditorialHeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onOpenAdmin: () => void;
}

export function EditorialHeader({ searchTerm, onSearchChange, onOpenAdmin }: EditorialHeaderProps) {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-serif tracking-tight">The Daily Grind</h1>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#coffee" className="text-sm tracking-wide uppercase hover:text-gray-600 transition-colors">Coffee</a>
              <a href="#food" className="text-sm tracking-wide uppercase hover:text-gray-600 transition-colors">Food</a>
              <a href="#about" className="text-sm tracking-wide uppercase hover:text-gray-600 transition-colors">About</a>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            {!showSearch ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowSearch(true)}
                className="text-gray-600 hover:text-black"
              >
                <Search className="h-4 w-4" />
              </Button>
            ) : (
              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => onSearchChange(e.target.value)}
                  className="w-64 border-0 border-b border-gray-300 rounded-none bg-transparent focus:border-black"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSearch(false)}
                  className="text-gray-600 hover:text-black"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onOpenAdmin}
              className="text-gray-600 hover:text-black"
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}